# Bleu-Provence

> The Official Digital Home of Bleu Provence — A Luxury French Bistro in Naples, FL

[![Website](https://img.shields.io/badge/website-bleuprovencenaples.com-darkblue?style=flat-square)](https://bleuprovencenaples.com)
[![Wine Shop](https://img.shields.io/badge/wine%20shop-bleuprovencefinewines.com-8B0000?style=flat-square)](https://bleuprovencefinewines.com)
[![Framework](https://img.shields.io/badge/framework-Preact%20%2B%20Vite-blueviolet?style=flat-square)](https://preactjs.com)
[![Performance](https://img.shields.io/badge/performance-Core%20Web%20Vitals%20Optimized-green?style=flat-square)](https://web.dev/vitals/)

## About

Bleu-Provence is a high-performance, SEO-optimized marketing website for **Bleu Provence**, an upscale French family-owned bistro in Naples, Florida.

It solves a critical challenge: presenting a luxury dining experience online with the elegance, speed, and discoverability it deserves without the bloat of traditional CMS platforms or heavy frameworks. Every design decision, every line of code, and every asset is optimized to capture local diners searching for fine French dining in Naples.

**Local SEO Targets**: *"French restaurant Naples"*, *"wine tasting Naples"*, *"French bistro Southwest Florida"*

## ⚡ Key Features

### 🚀 Blazing-Fast Performance

- **Preact** (~3KB) + **Vite** delivers near-instant load times
- Optimized for **Core Web Vitals**: LCP, CLS, INP
- Lighthouse scores in the 90s range
- Perfect for local SEO ranking visibility

### 🎨 Tailwind CSS Design System

- Fully responsive, utility-first styling
- Refined luxury aesthetic aligned with Bleu Provence's brand identity
- Dark, elegant color palette with gold accents
- Mobile-optimized for on-the-go diners

### 🌿 Zero External Dependencies

- ❌ No database
- ❌ No API calls
- ❌ No ad trackers or surveillance
- ✅ Google Search Console integration only
- Lightning-fast, predictable, and secure

### 🔍 SEO-First Architecture

- Canonical tags for duplicate prevention
- Automated XML sitemap generation (`dist/sitemap.xml`) at build time
- Rich meta tags and Open Graph for social sharing
- Structured data (JSON-LD) for restaurant schema markup
- Mobile-first indexing compatibility

### 🍷 Brand-Aligned Content Structure

- Custom content components built around Bleu Provence's story
- Sections: Chef, Sourcing (Farm-to-Table), Wine Collection, Events
- Storytelling-driven design to showcase restaurant heritage
- Direct reservation and contact CTAs

## 🎯 Tech Stack

| Component | Technology | Why? |
| ----------- | ----------- | ------ |
| **Framework** | Preact + Vite | Minimal bundle, instant builds, React-compatible |
| **Styling** | Tailwind CSS | Utility-first, lightweight, responsive-by-default |
| **Deployment** | Vercel | Instant CDN deployment, preview URLs, edge functions |
| **Database** | None | Static site = no server costs, instant load times, zero downtime |
| **External APIs** | None | Complete control, privacy-first, no vendor lock-in |
| **Testing** | Manual QA + Lighthouse | Performance metrics are the test suite |

## 🚀 Getting Started

### Prerequisites

- Node.js v22+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/GroovyHooked/Bleu-Provence.git
cd Bleu-Provence

# Install dependencies
npm install
```

### Local Development

```bash
npm run dev
```

Visit `http://localhost:5173` (Vite default). Changes hot-reload instantly.

### Build for Production

```bash
npm run build
```

Optimized files are output to `dist/`.

### Preview Production Build Locally

```bash
npm run preview
```

## 📁 Project Structure

```text
Bleu-Provence/
├── src/
│   ├── components/          # Preact components (Hero, Wine, Chef, Events, etc.)
│   ├── pages/               # Route pages
│   ├── assets/              # Images, fonts, icons
│   └── main.tsx            # App entry point
├── public/                  # Static assets (favicon, robots.txt)
├── scripts/
│   └── prerender.mjs        # Prerendering & automated dist/sitemap.xml generation
├── vite.config.ts           # Vite configuration
├── tailwind.config.ts       # Tailwind CSS config
├── package.json
└── README.md
```

## 🔍 SEO & Performance

### Core Web Vitals

- **LCP** (Largest Contentful Paint): <1s
- **CLS** (Cumulative Layout Shift): ~0.01
- **INP** (Interaction to Next Paint): <100ms

### Lighthouse Scores

- Performance: 99
- Accessibility: 95
- Best Practices: 100
- SEO: 100

### Local SEO Features

- ✅ Restaurant schema markup (address, phone, hours, cuisine type)
- ✅ Sitemap for all content pages
- ✅ Mobile optimization for local search
- ✅ Fast mobile-first indexing
- ✅ Canonical tags to prevent duplicate content issues

## 🌐 Live Demos

- **Main Website**: [www.bleuprovencenaples.com](https://www.bleuprovencenaples.com)
- **Wine Shop**: [www.bleuprovencefinewines.com](https://www.bleuprovencefinewines.com)

## 👨‍💻 Development Workflow

### Creating a New Page

1. Add a `.tsx` component in `src/pages/`
2. Add route in your router config
3. Add the route to `CORE_ROUTES` in `scripts/prerender.mjs` (so `dist/sitemap.xml` updates automatically on build)
4. Add canonical meta tag

### Adding Content

- Edit content components in `src/components/`
- Update meta tags for social sharing
- Rebuild and test Lighthouse scores

### Deployment

- Push to `main` branch
- Vercel auto-deploys
- Check deployment preview before merging

## 🤝 Contributing

This is the official website for Bleu Provence. Contributions are welcome for bug fixes and performance improvements. For feature requests, please discuss with the project maintainer.

## 📝 License

**All Rights Reserved** © 2025 Bleu Provence. This project is proprietary and not available for reuse or distribution.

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

**Last Updated**: March 24, 2026
