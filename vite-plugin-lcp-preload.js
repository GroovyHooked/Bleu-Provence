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

      // Vérifier si le manifest existe
      if (!fs.existsSync(absManifestPath)) {
        console.warn(`⚠️ [LCP plugin] Manifest introuvable: ${absManifestPath}`);
        return;
      }

      const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
      const manifest = JSON.parse(fs.readFileSync(absManifestPath, "utf-8"));

      // Résolution des assets via le manifest
      const resolveAsset = (imgPath) => {
        if (!imgPath) return null;

        // Nettoyer le chemin d'entrée (enlever le slash initial si présent)
        const cleanPath = imgPath.startsWith('/') ? imgPath.substring(1) : imgPath;

        // Chercher l'entrée correspondante dans le manifest
        const entry = manifest[cleanPath];
        if (entry && entry.file) {
          return `/${entry.file}`;
        }

        // Si pas trouvé directement, essayer de trouver par le nom de fichier
        const filename = imgPath.split('/').pop().split('\\').pop();
        const match = Object.values(manifest).find(
          (entry) => entry.file && entry.file.includes(filename)
        );

        return match ? `/${match.file}` : imgPath;
      };

      // Pré-résoudre tous les chemins d'assets dans la config
      const resolvedConfig = {};
      for (const [route, entries] of Object.entries(config)) {
        resolvedConfig[route] = (Array.isArray(entries) ? entries : [entries]).map(entry => ({
          ...entry,
          resolvedImage: resolveAsset(entry.image),
          resolvedMobileImage: entry.mobile_image ? resolveAsset(entry.mobile_image) : null
        }));
      }

      // Injecter le script runtime avec les chemins pré-résolus
      const script = `
        <script>
          (function() {
            try {
              const config = ${JSON.stringify(resolvedConfig)};
              const path = window.location.pathname;
              const entries = config[path] || config["/"];
              (Array.isArray(entries) ? entries : [entries]).forEach(entry => {
                if (!entry || !entry.resolvedImage) return;
                const link = document.createElement("link");
                link.rel = "preload";
                link.as = "image";
                if (window.innerWidth < 768 && entry.resolvedMobileImage) {
                  link.href = entry.resolvedMobileImage;
                  const existingLink = document.querySelector([href="link.href"]);
                  if (existingLink) {
                    // Already present → no action required
                    return;
                  }
                } else {
                  link.href = entry.resolvedImage;
                  const existingLink = document.querySelector([href="link.href"]);
                  if (existingLink) {
                    // Already present → no action required
                    return;
                  }
                }
                link.type = entry.type || "image/webp";
                link.fetchPriority = "${fetchPriority}";
                document.head.appendChild(link);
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