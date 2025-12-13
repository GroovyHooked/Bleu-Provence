import fs from "fs";
import { defineConfig, Plugin } from "vite";
import { ViteImageOptimizer } from "vite-plugin-image-optimizer";
import { visualizer } from "rollup-plugin-visualizer";
import { adapter, analyzer } from "vite-bundle-analyzer";
import { VitePWA } from "vite-plugin-pwa";
import compression from "vite-plugin-compression";
import dynamicLcpPlugin from "./vite-plugin-lcp-preload.js";
import preact from "@preact/preset-vite";
import path from "path";
import mdx from "@mdx-js/rollup";
import remarkGfm from "remark-gfm";
import remarkFrontmatter from "remark-frontmatter";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import { vitePrerenderPlugin } from "vite-prerender-plugin";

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
    <meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' https: data: blob:; script-src 'self' https://vercel.live https://cloud.umami.is/ 'unsafe-inline'; style-src 'self' https://fonts.googleapis.com 'unsafe-inline'; font-src https://fonts.gstatic.com; connect-src 'self' https://cloud.umami.is/ https://api-gateway.umami.dev/; object-src 'none'; base-uri 'self'; frame-src 'self' https://vercel.live;">
    <meta name="referrer" content="strict-origin-when-cross-origin">
`;

          // Insert security policies after the description meta tag
          html = html.replace(
            /(<meta\s+name="description"[^>]*>)/,
            `$1${securityPolicies}`,
          );
        }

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
            "page-index",
            "components-home",
            "components-shared",
            "vendor-ui-core",
            "vendor-preact",
            "vendor-router",
          ];
          criticalPatterns.forEach((pattern) => {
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

        // Inline critical CSS Hero/Header (anti-FOUC)
        const criticalCSS = `
                            <style>
                            section#home { min-height: 100vh; display: flex; align-items: center; justify-content: center; overflow: hidden; position: relative; pb-8 pt-8 md:pb-0 md:pt-0; }
                            .hero-bg { position: absolute; inset: 0; }
                            .hero-img { h-full w-full object-cover; aspect-ratio: 2500/1667; }
                            .overlay { position: absolute; inset: 0; bg-gradient-to-br from-brand-navy/85 via-brand-navy/70 to-brand-navy/30; }
                            .content { relative z-10 mx-auto max-w-4xl flex flex-col items-center px-4 text-center text-brand-cream md:px-8 -mt-24; }
                            .logo { w-full max-w-[900px] xl:max-w-[900px] h-auto rounded-2xl object-cover; aspect-ratio: 5/2; }
                            .text-gold { flex items-center gap-4 text-sm uppercase text-brand-gold h-8 md:h-10 leading-tight; }
                            .font-architects { font-family: Architects Daughter, cursive; font-size: 0.8rem; font-weight: 500; uppercase tracking-[0.25em] text-brand-cream drop-shadow-lg; }
                            </style>`;
        html = html.replace(/<\/head>/, criticalCSS + "\n</head>");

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
            // ✅ Analytics fusionnés (non-critique, chargé après page interactive)
            if (
              id.includes("@vercel/analytics") ||
              id.includes("@vercel/speed-insights")
            ) {
              return "vendor-analytics";
            }

            // Core framework (critique)
            if (
              id.includes("preact/") ||
              id.includes("preact-render-to-string/")
            ) {
              return "vendor-preact";
            }

            // Routing (critique)
            if (id.includes("react-router")) {
              return "vendor-router";
            }

            // UI core libraries (critique - utilisé partout)
            if (
              id.includes("lucide-react") ||
              id.includes("@radix-ui/") ||
              id.includes("clsx") ||
              id.includes("tailwind-merge")
            ) {
              return "vendor-ui-core";
            }

            // ✅ Tout le reste des vendors fusionnés (TanStack, set-cookie-parser, etc.)
            return "vendor-shared";
          }

          // Composants de la page d'accueil (lazy-loadés pour améliorer LCP)
          if (id.includes("/components/layout/home/")) {
            return "components-home";
          }

          // ✅ Composants partagés fusionnés (layout + ui + other)
          if (id.includes("/components/")) {
            return "components-shared";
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
    vitePrerenderPlugin({
      renderTarget: "#root",
      prerenderScript: "/client/prerender.tsx",
      additionalPrerenderRoutes: [
        "/giftcard",
        "/menu",
        "/farm",
        "/spaces",
        "/blog",
        "/404",
        "/blog/artisanal-black-olive-provencal-tapenade",
        "/blog/food-wine-pairing",
        "/blog/french-culinary-terms-bleu-provence",
        "/blog/the-secrets-of-the-mediterranean-diet",
        "/blog/beef-wellington",
        "/blog/early-dining",
        "/blog/happy-hour",
      ],
    }),
    mdx({
      jsxImportSource: "preact",
      remarkPlugins: [
        remarkGfm,
        remarkFrontmatter,
        [remarkMdxFrontmatter, { name: "frontmatter" }],
      ],
      providerImportSource: "@mdx-js/react",
    }),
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
    VitePWA({
      injectRegister: "inline",
      registerType: "autoUpdate",
      manifest: {
        name: "Bleu Provence",
        short_name: "Bleu Provence",
        description:
          "Bleu Provence is a French family restaurant in Naples Florida offering authentic Provence cuisine, terroir wines, and farm-to-table dining since 1999.",
        theme_color: "#5D83C6",
        background_color: "#f5e8c7",
        display: "standalone",
        start_url: "/",
        scope: "/",
        icons: [
          {
            src: "/apple-touch-icon.png",
            sizes: "180x180",
            type: "image/png",
          },
          {
            src: "/icon-192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any maskable",
          },
          {
            src: "/icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable",
          },
          {
            src: "/app_icon.png",
            sizes: "278x278",
            type: "image/png",
            purpose: "any",
          },
        ],
      },
      workbox: {
        navigateFallbackDenylist: [/^\/sitemap\.xml$/, /^\/robots\.txt$/],
      },
    }),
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
