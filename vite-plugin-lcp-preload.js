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

      // Générer les balises link pour chaque route
      let preloadLinks = '';
      const currentRoute = '/'; // Pour la page d'index, on utilise la route "/"

      if (config[currentRoute]) {
        config[currentRoute].forEach(entry => {
          const desktopImagePath = resolveAsset(entry.image);
          const mobileImagePath = entry.mobile_image ? resolveAsset(entry.mobile_image) : null;

          // Ajouter la balise pour l'image desktop
          if (desktopImagePath) {
            preloadLinks += `<link rel="preload" as="image" href="${desktopImagePath}" type="${entry.type || 'image/webp'}" fetchpriority="${fetchPriority}" media="(min-width: 768px)">\n`;
          }

          // Ajouter la balise pour l'image mobile si elle existe
          if (mobileImagePath) {
            preloadLinks += `<link rel="preload" as="image" href="${mobileImagePath}" type="${entry.type || 'image/webp'}" fetchpriority="${fetchPriority}" media="(max-width: 767px)">\n`;
          }
        });
      }

      // Injecter les balises link directement dans le HTML
      let html = fs.readFileSync(distIndex, "utf-8");
      html = html.replace(/<\/head>/, `${preloadLinks}</head>`);
      fs.writeFileSync(distIndex, html, "utf-8");

      console.log("✅ [LCP plugin] Balises de préchargement statiques injectées avec chemins hashés");
    },
  };
}