import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.resolve(rootDir, "dist");
const ssrDir = path.resolve(rootDir, "dist-ssr");
const publicDir = path.resolve(rootDir, "public");

const SITE_URL = "https://www.bleuprovencenaples.com";

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/"/g, "&quot;");
}

function resolveCanonical(canonical, routePath) {
  const target = canonical ?? routePath;
  if (target.startsWith("http://") || target.startsWith("https://")) {
    return target;
  }
  const normalized = target.startsWith("/") ? target : `/${target}`;
  return `${SITE_URL}${normalized}`;
}

function replaceMetaTag(html, attr, key, content) {
  const escaped = escapeAttr(content);
  const regex = new RegExp(
    `<meta\\s+[^>]*${attr}="${key}"[^>]*>`,
    "i",
  );
  const replacement = `<meta ${attr}="${key}" content="${escaped}" />`;
  if (regex.test(html)) {
    return html.replace(regex, replacement);
  }
  return html.replace(/<\/head>/i, `    ${replacement}\n  </head>`);
}

function injectRouteHead(template, head, routePath) {
  let html = template;
  if (!head) return html;

  const canonicalUrl = resolveCanonical(head.canonical, routePath);

  if (head.title) {
    html = html.replace(
      /<title>[\s\S]*?<\/title>/i,
      `<title>${escapeHtml(head.title)}</title>`,
    );
    html = replaceMetaTag(html, "property", "og:title", head.title);
    html = replaceMetaTag(html, "name", "twitter:title", head.title);
  }

  if (head.description) {
    html = replaceMetaTag(html, "name", "description", head.description);
    html = replaceMetaTag(html, "property", "og:description", head.description);
    html = replaceMetaTag(
      html,
      "name",
      "twitter:description",
      head.description,
    );
  }

  const canonicalTag = `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`;
  if (/<link\s+[^>]*rel="canonical"[^>]*>/i.test(html)) {
    html = html.replace(/<link\s+[^>]*rel="canonical"[^>]*>/i, canonicalTag);
  } else {
    html = html.replace(/<\/head>/i, `    ${canonicalTag}\n  </head>`);
  }

  html = replaceMetaTag(html, "property", "og:url", canonicalUrl);

  const jsonLdRegex =
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i;
  if (head.jsonLd) {
    const serialized = JSON.stringify(head.jsonLd).replace(/</g, "\\u003c");
    const scriptTag = `<script type="application/ld+json">${serialized}</script>`;
    if (jsonLdRegex.test(html)) {
      html = html.replace(jsonLdRegex, () => scriptTag);
    } else {
      html = html.replace(/<\/head>/i, `    ${scriptTag}\n  </head>`);
    }
  } else if (jsonLdRegex.test(html)) {
    html = html.replace(jsonLdRegex, "");
  }

  return html;
}

function injectAppHtml(template, appHtml) {
  const markerRegex = /<!--app-html-start-->[\s\S]*?<!--app-html-end-->/;
  if (markerRegex.test(template)) {
    return template.replace(markerRegex, () => appHtml);
  }
  return template.replace(
    /<div id="root">[\s\S]*?<\/div>\s*<\/body>/,
    () => `<div id="root">${appHtml}</div>\n  </body>`,
  );
}

function generateSitemapXml(routes) {
  const urls = routes
    .map(
      ({ path: routePath, lastmod, changefreq, priority }) => `  <url>
    <loc>${SITE_URL}${routePath}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

async function main() {
  const templatePath = path.join(distDir, "index.html");
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Client build index.html not found at ${templatePath}`);
  }
  const template = fs.readFileSync(templatePath, "utf-8");

  const entryFile = fs.existsSync(path.join(ssrDir, "entry-server.js"))
    ? path.join(ssrDir, "entry-server.js")
    : path.join(ssrDir, "entry-server.mjs");

  const { render, getPrerenderRoutes } = await import(
    pathToFileURL(entryFile).href
  );

  const routes = getPrerenderRoutes();
  console.log(`🔄 Prerendering ${routes.length} routes...`);

  for (const route of routes) {
    const { html: appHtml, head } = render(route.path);
    let pageHtml = injectRouteHead(template, head, route.path);
    pageHtml = injectAppHtml(pageHtml, appHtml);

    const outFile =
      route.path === "/"
        ? path.join(distDir, "index.html")
        : path.join(distDir, `${route.path.replace(/^\/+/, "")}.html`);

    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, pageHtml, "utf-8");
    console.log(`  ✅ ${route.path} -> ${path.relative(rootDir, outFile)}`);
  }

  const sitemapXml = generateSitemapXml(routes);
  fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf-8");
  fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemapXml, "utf-8");
  console.log(
    `✅ Updated sitemap.xml (${routes.length} URLs) in public/ and dist/`,
  );

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log("🧹 Cleaned up dist-ssr/");
}

main().catch((err) => {
  console.error("❌ Prerender failed:", err);
  process.exit(1);
});
