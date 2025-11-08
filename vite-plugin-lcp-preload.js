import fs from "fs";
import path from "path";

export default function dynamicLcpPlugin(options = {}) {
  const {
    configPath = "./lcp.config.json",
    fetchPriority = "high",
    manifestPath = "dist/.vite/manifest.json",
  } = options;
  console.log(manifestPath);

  return {
    name: "vite-plugin-dynamic-lcp",
    transformIndexHtml(html) {
      // Charger la config LCP

      if (!fs.existsSync(configPath)) return html;
      const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));

      // Charger le manifest si disponible (en build uniquement)
      let manifest = {};
      const absManifestPath = path.resolve(manifestPath);
      if (fs.existsSync(absManifestPath)) {
        manifest = JSON.parse(fs.readFileSync(absManifestPath, "utf-8"));
      }

      // Transformer les chemins en version build (avec hash si trouvé)
      const resolveAsset = (imgPath) => {
        const filename = imgPath.split('/').pop().split('\\').pop(); // Compatible avec les chemins Windows et Unix
        const match = Object.values(manifest).find(
          (entry) => entry.file && entry.file.includes(filename)
        );
        return match ? `/${match.file}` : imgPath; // fallback si pas trouvé
      };

      const script = `
                        <script>
                          (function() {
                            try {
                              const config = ${JSON.stringify(config)};
                              const path = window.location.pathname;
                              const entries = config[path] || config["/"];
                              const resolve = ${resolveAsset.toString()};

                              (entries || []).forEach((entry) => {
                                const link = document.createElement("link");
                                link.rel = "preload";
                                link.as = "image";

                                if(window.innerWidth < 768 && entry.mobile_image){
                                    link.href = resolve(entry.mobile_image);
                                } else {
                                    link.href = resolve(entry.image);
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

      return html.replace(/<\/head>/, `${script}\n</head>`);
    },
  };
}