import fs from "fs";
import { defineConfig, Plugin } from "vite";
import { ViteImageOptimizer } from "vite-plugin-image-optimizer";
import { visualizer } from "rollup-plugin-visualizer";
import dynamicLcpPlugin from "./vite-plugin-lcp-preload.js";
import react from "@vitejs/plugin-react-swc";
import path from "path";

function postBuildOptimizeCss(): Plugin {
  return {
    name: "post-build-optimize-css",
    apply: "build",
    closeBundle() {
      const indexPath = path.resolve(__dirname, "dist/index.html");

      if (fs.existsSync(indexPath)) {
        let html = fs.readFileSync(indexPath, "utf-8");

        // Find the blocking CSS tag
        html = html.replace(
          /<link rel="stylesheet"[^>]*href="([^"]+index-[^"]+\.css)"[^>]*>/,
          (_, href) => `
          <link rel="preload" href="${href}" as="style">
          <link rel="stylesheet" href="${href}" media="print" onload="this.media='all'">
          <noscript><link rel="stylesheet" href="${href}"></noscript>`,
        );

        // Writes the modified file
        fs.writeFileSync(indexPath, html, "utf-8");
        console.log("✅ post-build: CSS transformé pour non-blocking render");
      }
    },
  };
}

function postBuildPreloadJs(): Plugin {
  return {
    name: "post-build-preload-js",
    apply: "build",
    closeBundle() {
      const indexPath = path.resolve(__dirname, "dist/index.html");

      if (fs.existsSync(indexPath)) {
        let html = fs.readFileSync(indexPath, "utf-8");

        // Find the main Vite script (e.g., index-B8AW_0NB.js)
        const match = html.match(
          /<script type="module"[^>]*src="([^"]+index-[^"]+\.js)"[^>]*><\/script>/,
        );

        if (match && match[1]) {
          const jsPath = match[1];

          // Add the <link rel="modulepreload"> just before the <script> tag.
          html = html.replace(
            match[0],
            `<link rel="modulepreload" href="${jsPath}">\n${match[0]}`,
          );

          fs.writeFileSync(indexPath, html, "utf-8");
          console.log(`✅ post-build: ajout de modulepreload pour ${jsPath}`);
        } else {
          console.warn("⚠️ Aucun fichier JS principal trouvé dans index.html");
        }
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
    assetsInclude: [
      "**/*.jpg",
      "**/*.png",
      "**/*.webp",
      "**/*.svg",
      "**/*.jpeg",
    ],
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom"],
          utils: ["clsx", "tailwind-merge", "class-variance-authority"],
          "react-router": ["react-router-dom"],
          "tanstack-query": ["@tanstack/react-query"],
        },
      },
    },
    minify: "terser",
  },
  plugins: [
    react(),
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
    dynamicLcpPlugin({
      configPath: "./lcp.config.json",
      manifestPath: "dist/.vite/manifest.json",
    }),
    postBuildOptimizeCss(),
    postBuildPreloadJs(),
    visualizer({
      open: true,
      filename: "stats.html",
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client"),
    },
  },
}));