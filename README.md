# Bleu-Provence

> The Official Digital Home of Bleu Provence — A Luxury French Bistro in Naples, FL

[![Website](https://img.shields.io/badge/website-bleuprovencenaples.com-darkblue?style=flat-square)](https://www.bleuprovencenaples.com)
[![Wine Shop](https://img.shields.io/badge/wine%20shop-bleuprovencefinewines.com-8B0000?style=flat-square)](https://www.bleuprovencefinewines.com)
[![Framework](https://img.shields.io/badge/framework-Preact%20%2B%20Vite-blueviolet?style=flat-square)](https://preactjs.com)
[![Performance](https://img.shields.io/badge/performance-Core%20Web%20Vitals%20Optimized-green?style=flat-square)](https://web.dev/vitals/)

## About

Bleu-Provence is a high-performance, SEO-optimized website for **Bleu Provence**, an upscale French family-owned bistro in Naples, Florida.

It presents a luxury dining experience online with the elegance, speed, and discoverability it deserves without the bloat of traditional CMS platforms or heavy frameworks. Built with Preact, Vite, Tailwind CSS, and MDX, every route is statically prerendered at build time to maximize loading speed and search visibility.

**Local SEO Targets**: *"French restaurant Naples"*, *"wine tasting Naples"*, *"French bistro Southwest Florida"*

## ⚡ Key Features

### 🚀 Blazing-Fast Performance

- **Preact** (`~3KB`) + **Vite 7** delivers near-instant load times and fast builds
- **Build-time SSR prerendering** (`scripts/prerender.mjs`) via `preact-render-to-string`
- Static **LCP hero image preloads** injected directly into prerendered `<head>` tags
- **Brotli + Gzip compression** (`vite-plugin-compression`) and self-hosted webfonts (`vite-plugin-webfont-dl`)
- Optimized for **Core Web Vitals**: LCP, CLS, INP

### 📝 MDX Content & Structured Data

- Author blog articles, events, and recipes in **MDX** with frontmatter (`@mdx-js/rollup`, `remark-gfm`, `remark-frontmatter`, `remark-mdx-frontmatter`)
- Structured page data stored in JSON/TS under `client/data/`
- Comprehensive **JSON-LD schemas** under `client/schemas/` (Restaurant, Menu, Wine, Farm, Spaces, GiftCard, FAQ, Blog, Articles, Events, Recipes, including primary image objects)

### 🔍 SEO-First Architecture

- Automated XML sitemap generation (`dist/sitemap.xml`) at build time with `<image:image>` tags
- Canonical tags, Open Graph metadata, and `strict-origin-when-cross-origin` referrer policy
- `public/robots.txt` and `public/llms.txt` for search engines and AI crawlers
- Mobile-first indexing compatibility

### 🎨 Tailwind CSS Design System

- Fully responsive, utility-first styling
- Refined luxury aesthetic aligned with Bleu Provence's brand identity
- Dark, elegant color palette with gold accents
- Mobile-optimized for on-the-go diners

### 🌿 Lean & Privacy-First

- ❌ No database
- ❌ No ad trackers or invasive surveillance
- ✅ Deferred **Umami Analytics** (optional, configured via env vars, opt-out via `localStorage`)
- ✅ Google Search Console & Vercel Speed Insights support

## 🎯 Tech Stack

| Component | Technology | Purpose |
| --- | --- | --- |
| **Framework** | Preact 10 + Vite 7 + TypeScript | Minimal bundle, fast builds, React-compatible API |
| **Routing** | React Router 7 | Client-side navigation with lazy-loaded route chunks |
| **Styling** | Tailwind CSS 3 | Utility-first, lightweight, responsive design system |
| **Content** | MDX + JSON/TS | Articles, events, recipes, menus, FAQ, and spaces |
| **Prerendering** | `preact-render-to-string` + `scripts/prerender.mjs` | Static HTML generation, LCP preloads, and `dist/sitemap.xml` |
| **Optimization** | `sharp`, `svgo`, `vite-plugin-image-optimizer`, `vite-plugin-compression`, `vite-plugin-webfont-dl` | Responsive WebP assets, compression, and local fonts |
| **Analytics** | Umami (deferred) + `@vercel/speed-insights` | Privacy-friendly analytics and performance telemetry |
| **Testing** | Vitest | Automated test runner |
| **Deployment** | Vercel | Global CDN, preview URLs, HTTP security headers (`vercel.json`) |

## 🗺️ Routes

| Path | Description |
| --- | --- |
| `/` | Home page (Hero, story, highlights, FAQ) |
| `/menu` | Restaurant menu (`client/data/menu.json`) |
| `/wine` | Wine cellar & fine wines shop showcase |
| `/farm` | Farm-to-table sourcing (`client/data/farm.json`) |
| `/spaces` | Private dining & event spaces (`client/data/spaces.json`) |
| `/giftcard` | Gift card purchase options (`client/data/giftcard.json`) |
| `/recipes` | Recipes index |
| `/recipes/:slug` | Individual MDX recipe page |
| `/blog` | Blog & events index |
| `/blog/:slug` | Individual MDX article or event page |
| `/faq` | Frequently asked questions (`client/data/faq.json`) |
| `*` | Custom 404 page |

## 🚀 Getting Started

### Prerequisites

- Node.js v22+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/GroovyHooked/Bleu-Provence.git
cd Bleu-Provence

# Install dependencies
npm install
```

### Environment Variables (Optional)

To enable Umami analytics in production builds, define:

```env
VITE_UMAMI_URL=https://your-umami-instance.example.com
VITE_UMAMI_WEBSITE_ID=your-website-id
```

Analytics are automatically disabled in development mode (`import.meta.env.DEV`) and can be opted out via `localStorage.setItem('disableUmami', 'true')`.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server at `http://localhost:5173` |
| `npm run build` | Production build, copy Vite manifest, SSR build (`dist-ssr/`), and prerender static HTML + `dist/sitemap.xml` |
| `npm run preview` | Preview the production build with Vite |
| `npm run serve:dist` | Serve `dist/` as a static site |
| `npm test` | Run unit tests with Vitest (`vitest --run`) |
| `npm run typecheck` | Type-check the project with TypeScript (`tsc`) |
| `npm run format.fix` | Format files with Prettier |
| `npm run opt:img` | Convert/optimize images (`scripts/convert-images.cjs`) |
| `npm run images:responsive` | Generate responsive image variants (`scripts/generate-responsive-images.cjs`) |

## 📁 Project Structure

```text
Bleu-Provence/
├── client/
│   ├── assets/              # Images, logos, and media assets
│   ├── components/          # Preact components
│   │   ├── layout/          # Page layout, navigation, footer
│   │   ├── ui/              # Shared UI components (including NewsletterPopup)
│   │   └── umami/           # Deferred Umami analytics loader
│   ├── constants/           # Shared constants
│   ├── content/             # MDX content with frontmatter
│   │   ├── articles/        # Blog articles (9 files)
│   │   ├── events/          # Restaurant events (16 files)
│   │   └── recipes/         # French recipes (9 files)
│   ├── data/                # JSON/TS datasets (menu, faq, farm, giftcard, spaces, etc.)
│   ├── hooks/               # Custom hooks (device detection, exit intent, etc.)
│   ├── lib/                 # Content loaders and shared contexts
│   ├── pages/               # Route pages (Index, Menu, Wine, Farm, Spaces, GiftCard, Blog, Recipes, Faq, NotFound)
│   │   └── home/            # Home page sections
│   ├── schemas/             # JSON-LD structured data schemas per page and content type
│   ├── utils/               # Helper utilities
│   ├── App.tsx              # Router, route preloading, and app shell
│   ├── entry-server.tsx     # SSR entry point used during build-time prerendering
│   ├── global.css           # Global Tailwind styles
│   └── main.tsx             # Client entry point
├── public/                  # Static files (robots.txt, llms.txt, site.webmanifest, favicons, OG images)
├── scripts/
│   ├── prerender.mjs        # Static HTML prerendering, LCP preloads & dist/sitemap.xml generation
│   ├── convert-images.cjs   # Image conversion/optimization script
│   ├── generate-responsive-images.cjs  # Responsive WebP variant generator
│   └── resize-images.cjs    # Image resizing helper
├── index.html               # HTML template
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
├── vercel.json              # Vercel headers, redirects, and deployment config
├── vite.config.ts           # Vite, MDX, compression, image & font optimization config
├── package.json
└── README.md
```

## 🔍 SEO & Performance

### Core Web Vitals

- **LCP** (Largest Contentful Paint): < 1s
- **CLS** (Cumulative Layout Shift): ~0.01
- **INP** (Interaction to Next Paint): < 100ms

### Lighthouse Scores

- Performance: 99
- Accessibility: 95
- Best Practices: 100
- SEO: 100

### Local SEO Features

- ✅ JSON-LD structured data schemas (Restaurant, Menu, FAQ, Articles, Events, Recipes, and image objects)
- ✅ Automated XML sitemap (`dist/sitemap.xml`) with `<image:image>` entries
- ✅ Static SSR prerendering with per-route LCP image preloads
- ✅ `llms.txt` and `robots.txt`
- ✅ Canonical tags to prevent duplicate content issues
- ✅ Mobile-first optimization for local search

## 🌐 Live Demos

- **Main Website**: [www.bleuprovencenaples.com](https://www.bleuprovencenaples.com)
- **Wine Shop**: [www.bleuprovencefinewines.com](https://www.bleuprovencefinewines.com)

## 👨‍💻 Development Workflow

### Creating a New Page

1. Add a `.tsx` component in `client/pages/`
2. Register the route and lazy loader in `client/App.tsx` (both `pageLoaders`/`preloadRoute` and `<Routes>`)
3. Add the route to `CORE_ROUTES` and `ROUTE_PAGE_ENTRY` in `scripts/prerender.mjs` (and `ROUTE_LCP_PRELOADS` if it has a hero LCP image)
4. Add or update the corresponding JSON-LD schema in `client/schemas/` and canonical meta tags

### Adding Blog Posts, Events, or Recipes

1. Add an `.mdx` file with frontmatter in `client/content/articles/`, `client/content/events/`, or `client/content/recipes/`
2. Update the corresponding schema data in `client/schemas/` if needed
3. Run `npm run build` to verify prerendering and sitemap generation

### Optimizing Images

```bash
npm run opt:img
npm run images:responsive
```

### Deployment

- Push to the `main` branch
- Vercel automatically builds and deploys the site
- Check deployment previews before merging pull requests

## 🤝 Contributing

This is the official website for Bleu Provence. Contributions are welcome for bug fixes and performance improvements. For feature requests, please discuss with the project maintainer.

## 📝 License

**All Rights Reserved** © 2025–2027 Bleu Provence. This project is proprietary and not available for reuse or distribution.

## 👤 Author

**Thomas** — Digital Marketing & Web Developer  
[GitHub](https://github.com/GroovyHooked) | [Website](https://www.bleuprovencenaples.com)

---

## 📧 Contact

### **Bleu Provence Restaurant**

- 📍 Naples, Florida
- 🌐 [www.bleuprovencenaples.com](https://www.bleuprovencenaples.com)
- 🍷 [www.bleuprovencefinewines.com](https://www.bleuprovencefinewines.com)

---

**Last Updated**: January 1, 2027
