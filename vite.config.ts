import fs from "fs";
import { defineConfig, Plugin } from "vite";
import { ViteImageOptimizer } from "vite-plugin-image-optimizer";
import { visualizer } from "rollup-plugin-visualizer";
import { adapter, analyzer } from "vite-bundle-analyzer";
import { VitePWA } from "vite-plugin-pwa";
import compression from "vite-plugin-compression";
import dynamicLcpPlugin from "./vite-plugin-lcp-preload.js";
import webfontDownload from "vite-plugin-webfont-dl";
import preact from "@preact/preset-vite";
import path from "path";
import mdx from "@mdx-js/rollup";
import remarkGfm from "remark-gfm";
import remarkFrontmatter from "remark-frontmatter";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";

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
              <!-- CSP déplacé vers headers HTTP Vercel -->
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
                const preloadLink = `<link rel="modulepreload" href="/${entry.file}" crossorigin>`;
                if (!html.includes(preloadLink)) {
                  html = html.replace(/<\/head>/, `${preloadLink}\n</head>`);
                }
              }
            });
          });
          console.log("✅ Ajouté modulepreload pour chunks critiques LCP");
        }

        // Replace build timestamp placeholder for cache debugging
        const buildTimestamp = new Date().toISOString();
        html = html.replace(/__BUILD_TIMESTAMP__/g, buildTimestamp);
        console.log(`✅ Build timestamp injected: ${buildTimestamp}`);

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
  // Inject build timestamp for cache debugging
  define: {
    '__BUILD_TIMESTAMP__': JSON.stringify(new Date().toISOString()),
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
            // if (
            //   id.includes("@vercel/analytics") ||
            //   id.includes("@vercel/speed-insights")
            // ) {
            //   return "vendor-analytics";
            // }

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
    webfontDownload([
      "https://fonts.googleapis.com/css2?family=Lato:wght@300;400;500;600;700&family=Playfair+Display:wght@400;600;700&family=Josefin+Sans:wght@700&family=Architects+Daughter&display=swap",
    ]),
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
      includeAssets: ['**/*.{png,jpg,jpeg,svg,webp,ico}'],
      workbox: {
        // Forces the new SW to take control immediately
        skipWaiting: true,
        clientsClaim: true,
        // Automatically remove outdated caches from previous builds
        cleanupOutdatedCaches: true,
        navigateFallbackDenylist: [/^\/sitemap\.xml$/, /^\/robots\.txt$/],
        // Do not cache default navigation
        navigateFallback: null,
        // Cache optimization strategy per resource type
        runtimeCaching: [
          {
            // Pages HTML: Network-first (always search for the latest version)
            urlPattern: ({ request }) => request.mode === 'navigate',
            handler: 'NetworkFirst',
            options: {
              cacheName: 'pages-cache',
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 * 60, // 1 heure max
              },
              networkTimeoutSeconds: 3,
            },
          },
          {
            // Assets JS/CSS with hash: Cache-first (immutable)
            urlPattern: /\/assets\/.*\.(js|css)$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'assets-cache',
              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 60 * 60 * 24 * 365, // 1 year
              },
            },
          },
          {
            // Images: Stale-while-revalidate (fast but checks in the background)
            urlPattern: /\.(png|jpg|jpeg|svg|webp|ico)$/,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'images-cache',
              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 60 * 60 * 24 * 30, // 30 days
              },
            },
          },
        ],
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
