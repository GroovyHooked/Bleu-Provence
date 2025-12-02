import fs from "fs";
import path from "path";

export default function dynamicLcpPlugin(options = {}) {
  const {
    configPath = "./lcp.config.json",
    fetchPriority = "high",
    manifestPath = "dist/manifest.json",
  } = options;

  return {
    name: "vite-plugin-static-lcp-preload",
    closeBundle() {
      const distIndex = path.resolve("dist/index.html");
      const absManifestPath = path.resolve(manifestPath);

      if (!fs.existsSync(configPath) || !fs.existsSync(distIndex)) {
        console.warn("⚠️ [LCP plugin] Config ou index.html introuvable");
        return;
      }

      if (!fs.existsSync(absManifestPath)) {
        console.warn(`⚠️ [LCP plugin] Manifest introuvable: ${absManifestPath}`);
        return;
      }

      const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
      const manifest = JSON.parse(fs.readFileSync(absManifestPath, "utf-8"));

      const resolveAsset = (imgPath) => {
        if (!imgPath) return null;
        const cleanPath = imgPath.startsWith("/")
          ? imgPath.substring(1)
          : imgPath;
        const entry = manifest[cleanPath];
        if (entry && entry.file) {
          return `/${entry.file}`;
        }
        const filename = imgPath.split("/").pop().split("\\").pop();
        const match = Object.values(manifest).find(
          (e) => e.file && e.file.includes(filename),
        );
        return match ? `/${match.file}` : imgPath;
      };

      const resolvedConfig = {};
      for (const [route, entries] of Object.entries(config)) {
        resolvedConfig[route] = (
          Array.isArray(entries) ? entries : [entries]
        ).map((entry) => {
          if (entry.images) {
            return {
              ...entry,
              resolvedImages: entry.images.map((img) => ({
                ...img,
                resolvedPath: resolveAsset(img.path),
              })),
            };
          } else {
            return {
              ...entry,
              resolvedImage: resolveAsset(entry.image),
              resolvedMobileImage: entry.mobile_image
                ? resolveAsset(entry.mobile_image)
                : null,
            };
          }
        });
      }

      const script = `
        <script>
          (function() {
            try {
              const manifest = ${JSON.stringify(manifest)};
              const criticalChunks = [];

              // Preload critical vendor chunks for parallel loading
              Object.values(manifest).forEach(entry => {
                if (entry.file && (
                  entry.file.includes('vendor-react') ||
                  entry.file.includes('vendor-router') ||
                  entry.file.includes('vendor-radix-ui') ||
                  entry.file.includes('vendor-utils') ||
                  entry.file.includes('components-layout') ||
                  entry.file.includes('components-home')
                )) {
                  criticalChunks.push('/' + entry.file);
                }
              });

              // Add modulepreload hints for critical chunks
              criticalChunks.forEach(chunk => {
                const link = document.createElement("link");
                link.rel = "modulepreload";
                link.href = chunk;
                link.crossOrigin = "anonymous";
                document.head.appendChild(link);
              });

              const config = ${JSON.stringify(resolvedConfig)};
              const path = window.location.pathname;
              const entries = config[path];

              if (!entries) return;

              (Array.isArray(entries) ? entries : [entries]).forEach(entry => {
                if (!entry) return;

                const link = document.createElement("link");
                link.rel = "preload";
                link.as = "image";
                link.type = entry.type || "image/webp";
                link.fetchPriority = "${fetchPriority}";

                let imageUrl;

                if (entry.resolvedImages) {
                  const screenWidth = window.innerWidth;
                  const dpr = window.devicePixelRatio || 1;
                  const requiredWidth = screenWidth * dpr;
                  const sortedImages = entry.resolvedImages.sort((a, b) => a.width - b.width);
                  let bestImage = sortedImages.find(img => img.width >= requiredWidth);
                  if (!bestImage) {
                    bestImage = sortedImages[sortedImages.length - 1];
                  }
                  imageUrl = bestImage ? bestImage.resolvedPath : null;
                } else if (entry.resolvedImage) {
                  if (window.innerWidth < 768 && entry.resolvedMobileImage) {
                    imageUrl = entry.resolvedMobileImage;
                  } else {
                    imageUrl = entry.resolvedImage;
                  }
                }

                if (imageUrl) {
                  link.href = imageUrl;
                  const existingLink = document.querySelector('link[href="' + link.href + '"]');
                  if (existingLink) {
                    return;
                  }
                  document.head.appendChild(link);
                }
              });
            } catch (err) {
              console.warn("LCP preload error:", err);
            }
          })();
        </script>
      `;

      let html = fs.readFileSync(distIndex, "utf-8");
      html = html.replace(/<\/head>/, `${script}</head>`);
      fs.writeFileSync(distIndex, html, "utf-8");
    },
  };
}