import fs from "fs";
import { defineConfig, Plugin } from "vite";
import { ViteImageOptimizer } from "vite-plugin-image-optimizer";
import { visualizer } from "rollup-plugin-visualizer";
import { adapter, analyzer } from "vite-bundle-analyzer";
import compression from 'vite-plugin-compression';
import dynamicLcpPlugin from "./vite-plugin-lcp-preload.js";
import preact from "@preact/preset-vite";
import path from "path";

function postBuildTransformHtml(
  options: { isProduction: boolean } = { isProduction: true },
): Plugin {
  return {
    name: "post-build-transform-html",
    apply: "build",
    closeBundle() {
      const indexPath = path.resolve(__dirname, "dist/index.html");

      if (fs.existsSync(indexPath)) {
        let html = fs.readFileSync(indexPath, "utf-8");

        if (options.isProduction) {
          // Add security policies for production
          const securityPolicies = `
    <!-- Security policies -->
    <meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' https: data: blob:; script-src 'self' https://vercel.live 'unsafe-inline'; style-src 'self' https://fonts.googleapis.com 'unsafe-inline'; font-src https://fonts.gstatic.com; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-src 'self' https://vercel.live; upgrade-insecure-requests">
    <meta name="referrer" content="strict-origin-when-cross-origin">
`;

          // Insert security policies after the description meta tag
          html = html.replace(
            /(<meta\s+name="description"[^>]*>)/,
            `$1${securityPolicies}`,
          );
        }

        // Find the blocking CSS tag and make it non-blocking
        html = html.replace(
          /<link rel="stylesheet"[^>]*href="([^"]+index-[^"]+\.css)"[^>]*>/,
          (_, href) => `
          <link rel="preload" href="${href}" as="style">
          <link rel="stylesheet" href="${href}" media="print" onload="this.media='all'">
          <noscript><link rel="stylesheet" href="${href}"></noscript>`,
        );

        // Find the main Vite script and add a modulepreload link
        const match = html.match(
          /<script type="module"[^>]*src="([^"]+index-[^"]+\.js)"[^>]*><\/script>/,
        );

        if (match && match[1]) {
          const jsPath = match[1];
          html = html.replace(
            match[0],
            `<link rel="modulepreload" href="${jsPath}" crossorigin>\n${match[0]}`,
          );
        } else {
          console.warn("⚠️ Aucun fichier JS principal trouvé dans index.html");
        }

        // Ajouter modulepreload statiques pour chunks critiques home (réduit chaîne LCP)
        const manifestPath = path.resolve(__dirname, "dist/manifest.json");
        if (fs.existsSync(manifestPath)) {
          const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf-8"));
          const criticalPatterns = [
            'page-index',
            'components-home',
            'vendor-ui-core',
            'vendor-preact',
            'vendor-router'
          ];
          criticalPatterns.forEach(pattern => {
            Object.values(manifest).forEach((entry: any) => {
              if (entry.file && entry.file.includes(pattern)) {
                const preloadLink = `<link rel="modulepreload" href="/assets/${entry.file}" crossorigin>`;
                if (!html.includes(preloadLink)) {
                  html = html.replace(/<\/head>/, `${preloadLink}\n</head>`);
                }
              }
            });
          });
          console.log("✅ Ajouté modulepreload pour chunks critiques LCP");
        }

        // Writes the modified file
        fs.writeFileSync(indexPath, html, "utf-8");
        console.log(
          "✅ post-build: HTML transformé pour non-blocking render et preload",
        );
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 4000,
    publicDir: "public",
    fs: {
      allow: ["./client", "./shared", "./"],
      deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "server/**"],
    },
    allowedHosts: ["semigeometrically-unluminescent-deadra.ngrok-free.dev"],
  },
  build: {
    outDir: "dist",
    assetsDir: "assets",
    manifest: true,
    // Augmenter la limite d'avertissement pour les chunks (par défaut: 500)
    chunkSizeWarningLimit: 800,
    assetsInclude: [
      "**/*.jpg",
      "**/*.png",
      "**/*.webp",
      "**/*.svg",
      "**/*.jpeg",
    ],
    rollupOptions: {
      // Aggressive tree-shaking to eliminate unused code
      treeshake: {
        moduleSideEffects: false,
        propertyReadSideEffects: false,
        tryCatchDeoptimization: false,
      },
      output: {
        // Stratégie de chunking améliorée
        experimentalMinChunkSize: 1024, // Évite les micro-chunks < 1KB
        manualChunks: (id) => {
          // Librairies principales
          if (id.includes("node_modules")) {
            // Isolate analytics packages to prevent them from being in critical path
            // These will be loaded asynchronously after page interactive
            if (id.includes("@vercel/analytics")) {
              return "vendor-vercel-analytics";
            }
            if (id.includes("@vercel/speed-insights")) {
              return "vendor-vercel-speed-insights";
            }

            if (
              id.includes("preact/") ||
              id.includes("preact-render-to-string/")
            ) {
              return "vendor-preact";
            }
            if (
              id.includes("react-router") ||
              id.includes("set-cookie-parser")
            ) {
              return "vendor-router";
            }
            // Fusionner petits vendors critiques UI (lucide, radix, query-core, utils) en un chunk
            if (
              id.includes("lucide-react") ||
              id.includes("@radix-ui/") ||
              id.includes("@tanstack/react-query") ||
              id.includes("clsx") ||
              id.includes("tailwind-merge") ||
              id.includes("class-variance-authority")
            ) {
              return "vendor-ui-core";
            }
            // Autres dépendances node_modules regroupées par package
            const match = id.match(/node_modules\/(@[^/]+\/[^/]+|[^/]+)/);
            if (match) {
              return `vendor-${match[1].replace("@", "")}`;
            }
            return "vendor-others";
          }

          // Pages de l'application (déjà lazy-loadées dans App.tsx)
          if (id.includes("/pages/")) {
            const pageName = id.split("/pages/")[1].split(".")[0].toLowerCase();
            return `page-${pageName}`;
          }

          // Composants de la page d'accueil (lazy-loadés pour améliorer LCP)
          if (id.includes("/components/layout/home/")) {
            return "components-home";
          }

          // Composants partagés
          if (id.includes("/components/")) {
            if (id.includes("/components/layout/")) {
              return "components-layout";
            }
            if (id.includes("/components/ui/")) {
              return "components-ui";
            }
            return "components-other";
          }
        },
      },
    },
    minify: "terser",
    terserOptions: {
      compress: {
        // Remove console logs in production
        drop_console: true,
        drop_debugger: true,
        // Advanced dead code elimination
        dead_code: true,
        unused: true,
        // Remove unreachable code
        conditionals: true,
        evaluate: true,
        // Inline and optimize
        inline: 2,
        passes: 3,
      },
      mangle: {
        safari10: true,
      },
      format: {
        comments: false,
      },
    },
    cssMinify: "lightningcss",
  },
  plugins: [
    preact(),
    ViteImageOptimizer({
      jpg: {
        quality: 75, // Lower quality to reduce size
        progressive: true, // Enable progressive JPEGs
      },
      webp: {
        quality: 80,
      },
      png: {
        quality: 80,
      },
      svg: {
        plugins: [{ name: "removeViewBox" }, { name: "sortAttrs" }],
      },
    }),
    // Brotli + gzip compression for ~70% reduction in asset size 
    compression({
      verbose: true,
      disable: false,
      threshold: 10240,
      algorithm: "brotliCompress",
      ext: ".br",
    }),
    compression({
      verbose: true,
      disable: false,
      threshold: 10240,
      algorithm: "gzip",
      ext: ".gz",
    }),
    dynamicLcpPlugin({
      configPath: "./lcp.config.json",
      manifestPath: "dist/.vite/manifest.json",
    }),
    postBuildTransformHtml({ isProduction: mode === "production" }),
    visualizer({
      open: false,
      filename: "stats.html",
    }),
    adapter(
      analyzer({
        analyzerMode: "static", // Generates a static HTML report
        openAnalyzer: false, //
      }),
    ),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client"),
      react: "preact/compat",
      "react-dom/test-utils": "preact/test-utils",
      "react-dom": "preact/compat",
      "react/jsx-runtime": "preact/jsx-runtime",
    },
  },
}));
