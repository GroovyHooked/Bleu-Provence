import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const ROOT_DIR = path.resolve(process.cwd());
const DIST_DIR = path.join(ROOT_DIR, "dist");
const SSR_DIR = path.join(ROOT_DIR, "dist-ssr");
const SITE_URL = "https://www.bleuprovencenaples.com";

const CORE_ROUTES = [
  {
    route: "/",
    sourceFile: "client/pages/Index.tsx",
    fallbackLastmod: "2026-12-27",
    changefreq: "weekly",
    priority: "1.0",
  },
  {
    route: "/menu",
    sourceFile: "client/data/menu.json",
    fallbackLastmod: "2026-12-27",
    changefreq: "weekly",
    priority: "0.9",
  },
  {
    route: "/wine",
    sourceFile: "client/pages/Wine.tsx",
    fallbackLastmod: "2026-12-27",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    route: "/farm",
    sourceFile: "client/pages/Farm.tsx",
    fallbackLastmod: "2026-12-27",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    route: "/spaces",
    sourceFile: "client/pages/Spaces.tsx",
    fallbackLastmod: "2026-12-27",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    route: "/recipes",
    sourceFile: "client/pages/Recipes.tsx",
    fallbackLastmod: "2026-12-27",
    changefreq: "weekly",
    priority: "0.8",
  },
  {
    route: "/giftcard",
    sourceFile: "client/pages/GiftCard.tsx",
    fallbackLastmod: "2026-12-27",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    route: "/blog",
    sourceFile: "client/pages/Blog.tsx",
    fallbackLastmod: "2026-12-27",
    changefreq: "weekly",
    priority: "0.8",
  },
  {
    route: "/faq",
    sourceFile: "client/data/faq.json",
    fallbackLastmod: "2026-12-27",
    changefreq: "monthly",
    priority: "0.7",
  },
];

const ROUTE_PAGE_ENTRY = {
  "/": "client/pages/Index.tsx",
  "/menu": "client/pages/Menu.tsx",
  "/wine": "client/pages/Wine.tsx",
  "/farm": "client/pages/Farm.tsx",
  "/spaces": "client/pages/Spaces.tsx",
  "/recipes": "client/pages/Recipes.tsx",
  "/giftcard": "client/pages/GiftCard.tsx",
  "/blog": "client/pages/Blog.tsx",
  "/faq": "client/pages/Faq.tsx",
  "/404": "client/pages/NotFound.tsx",
};

/**
 * Static LCP hero image preload definitions per route.
 * Injected directly into prerendered <head> so the browser's HTML preload
 * scanner discovers the hero image immediately without waiting for JS.
 */
const ROUTE_LCP_PRELOADS = {
  "/": [
    {
      responsive: [
        { src: "client/assets/images/home/Bouillabaisse-480.webp", w: 480 },
        { src: "client/assets/images/home/Bouillabaisse-768.webp", w: 768 },
        { src: "client/assets/images/home/Bouillabaisse-1024.webp", w: 1024 },
        { src: "client/assets/images/home/Bouillabaisse-1440.webp", w: 1440 },
        { src: "client/assets/images/home/Bouillabaisse-1920.webp", w: 1920 },
        { src: "client/assets/images/home/Bouillabaisse.webp", w: 2500 },
      ],
      sizes: "100vw",
      type: "image/webp",
    },
    {
      src: "client/assets/images/home/logo_bleu_provence.webp",
      type: "image/webp",
    },
  ],
  "/wine": [
    {
      responsive: [
        { src: "client/assets/images/spaces/wine-room-480.webp", w: 480 },
        { src: "client/assets/images/spaces/wine-room-768.webp", w: 768 },
        { src: "client/assets/images/spaces/wine-room-1024.webp", w: 1024 },
        { src: "client/assets/images/spaces/wine-room-1440.webp", w: 1440 },
        { src: "client/assets/images/spaces/wine-room-1920.webp", w: 1920 },
        { src: "client/assets/images/spaces/wine-room.webp", w: 2500 },
      ],
      sizes: "100vw",
      type: "image/webp",
    },
  ],
  "/farm": [
    {
      responsive: [
        { src: "client/assets/images/farm/CariotFamily-480.webp", w: 480 },
        { src: "client/assets/images/farm/CariotFamily-768.webp", w: 768 },
        { src: "client/assets/images/farm/CariotFamily-1024.webp", w: 1024 },
        { src: "client/assets/images/farm/CariotFamily-1440.webp", w: 1440 },
        { src: "client/assets/images/farm/CariotFamily-1920.webp", w: 1920 },
        { src: "client/assets/images/farm/CariotFamily.webp", w: 2500 },
      ],
      sizes: "100vw",
      type: "image/webp",
    },
  ],
  "/spaces": [
    {
      responsive: [
        { src: "client/assets/images/spaces/main-dining-room-480.webp", w: 480 },
        { src: "client/assets/images/spaces/main-dining-room-768.webp", w: 768 },
        { src: "client/assets/images/spaces/main-dining-room-1024.webp", w: 1024 },
        { src: "client/assets/images/spaces/main-dining-room-1440.webp", w: 1440 },
        { src: "client/assets/images/spaces/main-dining-room-1920.webp", w: 1920 },
        { src: "client/assets/images/spaces/main-dining-room.webp", w: 2500 },
      ],
      sizes: "100vw",
      type: "image/webp",
    },
  ],
  "/giftcard": [
    {
      src: "client/assets/images/giftcard/gift-card.webp",
      type: "image/webp",
    },
  ],
};

function escapeHtmlAttr(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtmlText(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeXml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function replaceOrInsertTag(html, regex, replacement) {
  if (regex.test(html)) {
    return html.replace(regex, () => replacement);
  }
  return html.replace("</head>", () => `    ${replacement}\n  </head>`);
}

function removeTag(html, regex) {
  return html.replace(regex, "");
}

function getTodayIsoDate() {
  return new Date().toISOString().slice(0, 10);
}

function getGitLastModDate(relativeFilePath, fallbackDate) {
  try {
    // Check if shallow repo (e.g. Vercel CI shallow clone) where git log can be misleading
    const isShallow = execSync("git rev-parse --is-shallow-repository", {
      cwd: ROOT_DIR,
      stdio: ["ignore", "pipe", "ignore"],
    })
      .toString()
      .trim();

    if (isShallow !== "true") {
      const out = execSync(`git log -1 --format=%cs -- "${relativeFilePath}"`, {
        cwd: ROOT_DIR,
        stdio: ["ignore", "pipe", "ignore"],
      })
        .toString()
        .trim();
      if (/^\d{4}-\d{2}-\d{2}$/.test(out)) {
        return out;
      }
    }
  } catch {
    // Fallback when git history is unavailable
  }
  return fallbackDate || getTodayIsoDate();
}

function extractMdxFrontmatterDate(mdxFilePath) {
  try {
    const raw = fs.readFileSync(mdxFilePath, "utf-8");
    const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!fmMatch) return null;
    const fm = fmMatch[1];
    const dateMatch =
      fm.match(/^\s*updatedAt:\s*["']?(\d{4}-\d{2}-\d{2})/m) ||
      fm.match(/^\s*date:\s*["']?(\d{4}-\d{2}-\d{2})/m) ||
      fm.match(/^\s*startDate:\s*["']?(\d{4}-\d{2}-\d{2})/m);
    if (dateMatch && dateMatch[1] <= getTodayIsoDate()) {
      return dateMatch[1];
    }
  } catch {
    // Ignore parse errors and fall back
  }
  return null;
}

function buildManifestAssetIndex(manifest) {
  const byStemAndExt = new Map();
  const byExactPath = new Set();

  for (const entry of Object.values(manifest)) {
    if (!entry || !entry.file) continue;
    const builtUrl = `/${entry.file}`;
    byExactPath.add(builtUrl);

    const base = path.basename(entry.file);
    const stripped = base.replace(/-[A-Za-z0-9_-]{6,}(\.[^.]+)$/, "$1");
    if (!byStemAndExt.has(stripped)) {
      byStemAndExt.set(stripped, builtUrl);
    }
  }

  return { byStemAndExt, byExactPath };
}

function resolveManifestAssetUrl(sourcePath, manifest, assetIndex) {
  if (!sourcePath) return null;
  if (manifest[sourcePath]?.file) {
    return `/${manifest[sourcePath].file}`;
  }
  const base = path.basename(sourcePath);
  if (assetIndex.byStemAndExt.has(base)) {
    return assetIndex.byStemAndExt.get(base);
  }
  if (sourcePath.startsWith("/")) return sourcePath;
  return null;
}

function buildLcpPreloadTags(route, head, manifest, assetIndex) {
  const tags = [];
  const defs = ROUTE_LCP_PRELOADS[route];

  if (defs) {
    for (const def of defs) {
      if (def.responsive) {
        const parts = def.responsive
          .map((item) => {
            const url = resolveManifestAssetUrl(item.src, manifest, assetIndex);
            return url ? `${url} ${item.w}w` : null;
          })
          .filter(Boolean);
        if (parts.length > 0) {
          tags.push(
            `<link rel="preload" as="image" type="${escapeHtmlAttr(def.type)}" imagesrcset="${escapeHtmlAttr(parts.join(", "))}" imagesizes="${escapeHtmlAttr(def.sizes || "100vw")}" fetchpriority="high" />`,
          );
        }
      } else if (def.src) {
        const url = resolveManifestAssetUrl(def.src, manifest, assetIndex);
        if (url) {
          tags.push(
            `<link rel="preload" as="image" type="${escapeHtmlAttr(def.type)}" href="${escapeHtmlAttr(url)}" fetchpriority="high" />`,
          );
        }
      }
    }
  } else if (head?.lcpImage) {
    const clean = head.lcpImage.split(/[?#]/)[0].toLowerCase();
    const mime = clean.endsWith(".webp")
      ? "image/webp"
      : clean.endsWith(".png")
        ? "image/png"
        : "image/jpeg";
    tags.push(
      `<link rel="preload" as="image" type="${mime}" href="${escapeHtmlAttr(head.lcpImage)}" fetchpriority="high" />`,
    );
  }

  return tags;
}

function reconcileAssetUrls(html, assetIndex) {
  const missingAssets = [];

  const reconciled = html.replace(
    /\/assets\/([A-Za-z0-9_.-]+\.(?:webp|jpg|jpeg|png|svg|gif|avif|woff2?|css|js))/g,
    (fullMatch, filename) => {
      const diskPath = path.join(DIST_DIR, "assets", filename);
      if (fs.existsSync(diskPath)) {
        return fullMatch;
      }

      const stripped = filename.replace(/-[A-Za-z0-9_-]{6,}(\.[^.]+)$/, "$1");
      const mapped = assetIndex.byStemAndExt.get(stripped);
      if (mapped && fs.existsSync(path.join(DIST_DIR, mapped.slice(1)))) {
        return mapped;
      }

      missingAssets.push(fullMatch);
      return fullMatch;
    },
  );

  return { html: reconciled, missingAssets };
}

function getRouteExtraStylesheets(route, manifest) {
  const entryKey =
    ROUTE_PAGE_ENTRY[route] ||
    (route.startsWith("/blog/")
      ? "client/pages/BlogPost.tsx"
      : route.startsWith("/recipes/")
        ? "client/pages/RecipePost.tsx"
        : null);

  if (!entryKey) return [];
  const entry = manifest[entryKey];
  if (!entry || !Array.isArray(entry.css)) return [];
  return entry.css.map((cssFile) => `/${cssFile}`);
}

function injectRouteHtml(
  template,
  appHtml,
  head,
  route,
  extraStylesheets,
  lcpPreloadTags,
) {
  let html = template;

  if (head) {
    const safeTitle = escapeHtmlText(head.title);
    const safeAttrTitle = escapeHtmlAttr(head.title);
    const safeDesc = escapeHtmlAttr(head.description);
    const safeRobots = escapeHtmlAttr(
      head.robots ||
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    );
    const safeOgType = escapeHtmlAttr(head.ogType || "website");
    const safeOgImage = escapeHtmlAttr(head.ogImage);
    const safeOgAlt = escapeHtmlAttr(head.ogImageAlt || head.title);
    const safeOgTypeMime = escapeHtmlAttr(head.ogImageType || "image/jpeg");

    html = replaceOrInsertTag(
      html,
      /<title>[\s\S]*?<\/title>/i,
      `<title>${safeTitle}</title>`,
    );

    html = replaceOrInsertTag(
      html,
      /<meta\s+name="description"[^>]*>/i,
      `<meta name="description" content="${safeDesc}" />`,
    );

    html = replaceOrInsertTag(
      html,
      /<meta\s+name="robots"[^>]*>/i,
      `<meta name="robots" content="${safeRobots}" />`,
    );

    if (head.canonical) {
      const safeCanonical = escapeHtmlAttr(head.canonical);
      html = replaceOrInsertTag(
        html,
        /<link\s+rel="canonical"[^>]*>/i,
        `<link rel="canonical" href="${safeCanonical}" />`,
      );
      html = replaceOrInsertTag(
        html,
        /<meta\s+property="og:url"[^>]*>/i,
        `<meta property="og:url" content="${safeCanonical}" />`,
      );
    } else {
      html = removeTag(html, /\s*<link\s+rel="canonical"[^>]*>\s*/i);
      html = removeTag(html, /\s*<meta\s+property="og:url"[^>]*>\s*/i);
    }

    // Open Graph
    html = replaceOrInsertTag(
      html,
      /<meta\s+property="og:title"[^>]*>/i,
      `<meta property="og:title" content="${safeAttrTitle}" />`,
    );
    html = replaceOrInsertTag(
      html,
      /<meta\s+property="og:description"[^>]*>/i,
      `<meta property="og:description" content="${safeDesc}" />`,
    );
    html = replaceOrInsertTag(
      html,
      /<meta\s+property="og:type"[^>]*>/i,
      `<meta property="og:type" content="${safeOgType}" />`,
    );
    html = replaceOrInsertTag(
      html,
      /<meta\s+property="og:image"[^>]*>/i,
      `<meta property="og:image" content="${safeOgImage}" />`,
    );
    html = replaceOrInsertTag(
      html,
      /<meta\s+property="og:image:secure_url"[^>]*>/i,
      `<meta property="og:image:secure_url" content="${safeOgImage}" />`,
    );
    html = replaceOrInsertTag(
      html,
      /<meta\s+property="og:image:alt"[^>]*>/i,
      `<meta property="og:image:alt" content="${safeOgAlt}" />`,
    );
    html = replaceOrInsertTag(
      html,
      /<meta\s+property="og:image:type"[^>]*>/i,
      `<meta property="og:image:type" content="${safeOgTypeMime}" />`,
    );

    if (head.ogImageWidth && head.ogImageHeight) {
      html = replaceOrInsertTag(
        html,
        /<meta\s+property="og:image:width"[^>]*>/i,
        `<meta property="og:image:width" content="${escapeHtmlAttr(head.ogImageWidth)}" />`,
      );
      html = replaceOrInsertTag(
        html,
        /<meta\s+property="og:image:height"[^>]*>/i,
        `<meta property="og:image:height" content="${escapeHtmlAttr(head.ogImageHeight)}" />`,
      );
    } else {
      html = removeTag(html, /\s*<meta\s+property="og:image:width"[^>]*>\s*/i);
      html = removeTag(html, /\s*<meta\s+property="og:image:height"[^>]*>\s*/i);
    }

    // Article metadata
    if (head.ogType === "article" && head.articlePublishedTime) {
      html = replaceOrInsertTag(
        html,
        /<meta\s+property="article:published_time"[^>]*>/i,
        `<meta property="article:published_time" content="${escapeHtmlAttr(head.articlePublishedTime)}" />`,
      );
    }
    if (head.ogType === "article" && head.articleModifiedTime) {
      html = replaceOrInsertTag(
        html,
        /<meta\s+property="article:modified_time"[^>]*>/i,
        `<meta property="article:modified_time" content="${escapeHtmlAttr(head.articleModifiedTime)}" />`,
      );
    }
    if (head.ogType === "article" && head.articleAuthor) {
      html = replaceOrInsertTag(
        html,
        /<meta\s+property="article:author"[^>]*>/i,
        `<meta property="article:author" content="${escapeHtmlAttr(head.articleAuthor)}" />`,
      );
    }

    // Twitter Cards
    html = replaceOrInsertTag(
      html,
      /<meta\s+name="twitter:title"[^>]*>/i,
      `<meta name="twitter:title" content="${safeAttrTitle}" />`,
    );
    html = replaceOrInsertTag(
      html,
      /<meta\s+name="twitter:description"[^>]*>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`,
    );
    html = replaceOrInsertTag(
      html,
      /<meta\s+name="twitter:image"[^>]*>/i,
      `<meta name="twitter:image" content="${safeOgImage}" />`,
    );
    html = replaceOrInsertTag(
      html,
      /<meta\s+name="twitter:image:alt"[^>]*>/i,
      `<meta name="twitter:image:alt" content="${safeOgAlt}" />`,
    );

    // JSON-LD structured data
    if (head.jsonLd) {
      const safeJsonLd = JSON.stringify(head.jsonLd).replace(
        /<\/script/gi,
        "<\\/script",
      );
      html = replaceOrInsertTag(
        html,
        /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
        `<script type="application/ld+json">${safeJsonLd}</script>`,
      );
    } else {
      html = html.replace(
        /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>\s*/i,
        "",
      );
    }
  }

  // Inject route-specific LCP image preloads
  for (const tag of lcpPreloadTags) {
    if (!html.includes(tag)) {
      html = html.replace("</head>", () => `    ${tag}\n  </head>`);
    }
  }

  // Inject any route-specific stylesheets (e.g. menu-styles.css on /menu)
  for (const href of extraStylesheets) {
    if (!html.includes(href)) {
      html = html.replace(
        "</head>",
        () => `    <link rel="stylesheet" href="${href}" />\n  </head>`,
      );
    }
  }

  // Replace root container contents with prerendered DOM
  const rootRegex = /<div\s+id="root">[\s\S]*?<\/div>\s*(?=<\/body>)/i;
  if (!rootRegex.test(html)) {
    throw new Error(
      `Could not find <div id="root"> container in template for ${route}`,
    );
  }
  html = html.replace(rootRegex, () => `<div id="root">${appHtml}</div>\n  `);

  return html;
}

function generateSitemapXml(entries) {
  const urlBlocks = entries
    .map(({ loc, lastmod, changefreq, priority, imageUrl }) => {
      const imageBlock = imageUrl
        ? `\n    <image:image>\n      <image:loc>${escapeXml(imageUrl)}</image:loc>\n    </image:image>`
        : "";
      return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${escapeXml(lastmod)}</lastmod>
    <changefreq>${escapeXml(changefreq)}</changefreq>
    <priority>${escapeXml(priority)}</priority>${imageBlock}
  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlBlocks}
</urlset>
`;
}

async function main() {
  const templatePath = path.join(DIST_DIR, "index.html");
  const manifestPath = path.join(DIST_DIR, ".vite", "manifest.json");
  const serverEntryPath = path.join(SSR_DIR, "entry-server.js");

  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing built client template at ${templatePath}`);
  }
  if (!fs.existsSync(serverEntryPath)) {
    throw new Error(`Missing built SSR entry at ${serverEntryPath}`);
  }

  const template = fs.readFileSync(templatePath, "utf-8");
  const manifest = fs.existsSync(manifestPath)
    ? JSON.parse(fs.readFileSync(manifestPath, "utf-8"))
    : {};
  const assetIndex = buildManifestAssetIndex(manifest);

  const serverEntry = await import(pathToFileURL(serverEntryPath).href);
  const { renderRoute, getDiscoveredDynamicRoutes } = serverEntry;
  const { blogSlugs, recipeSlugs } = getDiscoveredDynamicRoutes();

  const allRoutes = [
    ...CORE_ROUTES.map((r) => r.route),
    ...blogSlugs.map((slug) => `/blog/${slug}`),
    ...recipeSlugs.map((slug) => `/recipes/${slug}`),
    "/404",
  ];

  console.log(`\n🚀 Prerendering ${allRoutes.length} routes (including /404)...`);

  const allMissingAssets = new Set();
  const routeImages = new Map();

  for (const route of allRoutes) {
    const { html: rawAppHtml, head } = await renderRoute(route);
    if (head?.ogImage) {
      routeImages.set(route, head.ogImage);
    }
    const { html: appHtml, missingAssets } = reconcileAssetUrls(
      rawAppHtml,
      assetIndex,
    );

    for (const asset of missingAssets) {
      allMissingAssets.add(`${route}: ${asset}`);
    }

    if (!appHtml || appHtml.trim().length < 100) {
      throw new Error(`Prerendered HTML for "${route}" is unexpectedly empty`);
    }
    if (
      appHtml.includes("JavaScript is disabled") ||
      appHtml.includes("loading-fallback")
    ) {
      throw new Error(
        `Prerendered HTML for "${route}" still contains a loading/noscript fallback shell`,
      );
    }

    const extraStylesheets = getRouteExtraStylesheets(route, manifest);
    const lcpPreloadTags = buildLcpPreloadTags(route, head, manifest, assetIndex);
    const finalHtml = injectRouteHtml(
      template,
      appHtml,
      head,
      route,
      extraStylesheets,
      lcpPreloadTags,
    );

    const outFile =
      route === "/"
        ? path.join(DIST_DIR, "index.html")
        : route === "/404"
          ? path.join(DIST_DIR, "404.html")
          : path.join(DIST_DIR, route.slice(1), "index.html");

    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, finalHtml, "utf-8");
    console.log(
      `  ✓ ${route.padEnd(55)} -> ${path.relative(ROOT_DIR, outFile)} (${head?.title || "no title"})`,
    );
  }

  if (allMissingAssets.size > 0) {
    console.warn("\n⚠️ Unresolved /assets/ references detected:");
    for (const item of allMissingAssets) {
      console.warn(`  - ${item}`);
    }
    throw new Error("Aborting prerender due to unresolved asset URLs.");
  }

  // Generate automated dist/sitemap.xml (excluding /404)
  const sitemapEntries = [];

  for (const item of CORE_ROUTES) {
    const loc = item.route === "/" ? `${SITE_URL}/` : `${SITE_URL}${item.route}`;
    sitemapEntries.push({
      loc,
      lastmod: getGitLastModDate(item.sourceFile, item.fallbackLastmod),
      changefreq: item.changefreq,
      priority: item.priority,
      imageUrl: routeImages.get(item.route) || null,
    });
  }

  for (const slug of blogSlugs) {
    const articleRel = `client/content/articles/${slug}.mdx`;
    const eventRel = `client/content/events/${slug}.mdx`;
    const isArticle = fs.existsSync(path.join(ROOT_DIR, articleRel));
    const relPath = isArticle ? articleRel : eventRel;
    const absPath = path.join(ROOT_DIR, relPath);
    const lastmod =
      extractMdxFrontmatterDate(absPath) || getGitLastModDate(relPath);

    sitemapEntries.push({
      loc: `${SITE_URL}/blog/${slug}`,
      lastmod,
      changefreq: "monthly",
      priority: isArticle ? "0.7" : "0.6",
      imageUrl: routeImages.get(`/blog/${slug}`) || null,
    });
  }

  for (const slug of recipeSlugs) {
    const relPath = `client/content/recipes/${slug}.mdx`;
    const absPath = path.join(ROOT_DIR, relPath);
    const lastmod =
      extractMdxFrontmatterDate(absPath) || getGitLastModDate(relPath);

    sitemapEntries.push({
      loc: `${SITE_URL}/recipes/${slug}`,
      lastmod,
      changefreq: "monthly",
      priority: "0.7",
      imageUrl: routeImages.get(`/recipes/${slug}`) || null,
    });
  }

  const sitemapXml = generateSitemapXml(sitemapEntries);
  const sitemapPath = path.join(DIST_DIR, "sitemap.xml");
  fs.writeFileSync(sitemapPath, sitemapXml, "utf-8");
  console.log(
    `\n🗺️  Generated ${path.relative(ROOT_DIR, sitemapPath)} with ${sitemapEntries.length} URLs`,
  );

  // Clean up temporary SSR bundle directory
  fs.rmSync(SSR_DIR, { recursive: true, force: true });
  console.log("🧹 Cleaned up dist-ssr/\n✅ Prerendering complete!");
}

main().catch((err) => {
  console.error("❌ Prerender failed:", err);
  process.exit(1);
});
