import fs from "fs";

export default function dynamicLcpPlugin(options = {}) {
    const { configPath = "./lcp.config.json", fetchPriority = "high" } = options;

    return {
        name: "vite-plugin-dynamic-lcp",
        transformIndexHtml(html) {
            if (!fs.existsSync(configPath)) return html;

            const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
            const script = `
                        <script>
                          (function() {
                            try {
                              const config = ${JSON.stringify(config)};
                              const path = window.location.pathname;
                              const entries = config[path] || config["/"];

                              (entries || []).forEach((entry) => {
                                const link = document.createElement("link");
                                link.rel = "preload";
                                link.as = "image";

                                if(window.innerWidth < 768 && entry.mobile_image){
                                    link.href = entry.mobile_image;
                                } else {
                                    link.href = entry.image;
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