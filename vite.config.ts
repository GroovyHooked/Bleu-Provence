import fs from "fs";
import { defineConfig, Plugin } from "vite";
import { ViteImageOptimizer } from "vite-plugin-image-optimizer";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { createServer } from "./server";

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
    port: 3000,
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
    assetsInclude: ["**/*.jpg", "**/*.png", "**/*.webp", "**/*.svg"],
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom"],
          utils: ["clsx", "tailwind-merge", "class-variance-authority"],
        },
      },
    },
    minify: "terser",
  },
  plugins: [
    react(),
    expressPlugin(),
    ViteImageOptimizer({
      jpg: {
        quality: 80, // Lower quality to reduce size
        progressive: true, // Enable progressive JPEGs
      },
      webp: {
        quality: 80,
      },
      png: {
        quality: 80,
      },
    }),
    postBuildOptimizeCss(),
    postBuildPreloadJs(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client"),
      "@shared": path.resolve(__dirname, "./shared"),
    },
  },
}));

function expressPlugin(): Plugin {
  return {
    name: "express-plugin",
    apply: "serve", // Only apply during development (serve mode)
    configureServer(server) {
      const app = createServer();

      // Add Express app as middleware to Vite dev server
      server.middlewares.use(app);
    },
  };
}
