import fs from "fs";

export default function dynamicLcpPlugin(options = {}) {
  const {
    configPath = "./lcp.config.json",
    fetchPriority = "high",
    manifestPublicPath = "/.vite/manifest.json", // chemin public après build
  } = options;

  return {
    name: "vite-plugin-dynamic-lcp",
    transformIndexHtml(html) {
      if (!fs.existsSync(configPath)) return html;

      const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));

      const script = `
        <script>
          (async function() {
            try {
              const res = await fetch("${manifestPublicPath}");
              const manifest = await res.json();
              const config = ${JSON.stringify(config)};
              const currentPath = window.location.pathname;
              const entries = config[currentPath] || config["/"];

              const resolveAsset = (imgPath) => {
                const filename = imgPath.split('/').pop().split('\\\\').pop();
                const match = Object.values(manifest).find(
                  (entry) => entry.file && entry.file.includes(filename)
                );
                return match ? "/" + match.file : imgPath;
              };

              (Array.isArray(entries) ? entries : [entries]).forEach((entry) => {
                if (!entry) return;
                const link = document.createElement("link");
                link.rel = "preload";
                link.as = "image";
                link.href =
                  window.innerWidth < 768 && entry.mobile_image
                    ? resolveAsset(entry.mobile_image)
                    : resolveAsset(entry.image);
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