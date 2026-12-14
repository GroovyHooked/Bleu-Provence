import { renderToStringAsync } from "preact-render-to-string";
import { StaticRouter } from "react-router";
import { Routes, Route } from "react-router-dom";

// Import contexts for SSR
import { MenuContext } from "./App";
import { TopbarSliderContext } from "./components/layout/PageLayout";

// Import components (not lazy-loaded for SSR)
import Index from "./pages/Index";
import GiftCard from "./pages/GiftCard";
import Menu from "./pages/Menu";
import Farm from "./pages/Farm";
import Spaces from "./pages/Spaces";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import NotFound from "./pages/NotFound";

// Static pages to prerender
const staticRoutes = [
  "/",
  "/giftcard",
  "/menu",
  "/farm",
  "/spaces",
  "/blog",
  "/404",
];

// Dynamic blog routes (articles + events)
const blogRoutes = [
  "/blog/artisanal-black-olive-provencal-tapenade",
  "/blog/food-wine-pairing",
  "/blog/french-culinary-terms-bleu-provence",
  "/blog/the-secrets-of-the-mediterranean-diet",
  "/blog/beef-wellington",
  "/blog/early-dining",
  "/blog/happy-hour",
];

// SEO meta for each route
const routeMeta: Record<string, { title: string; description: string }> = {
  "/": {
    title:
      "Bleu Provence | French Restaurant Naples FL | Family-Owned Since 1999",
    description:
      "Experience authentic French cuisine at Bleu Provence in Naples, Florida. Family-owned since 1999, featuring Provence specialties, farm-to-table dishes, and 3,000+ wine selections.",
  },
  "/giftcard": {
    title: "Gift Cards | Bleu Provence French Restaurant Naples FL",
    description:
      "Give the gift of fine French dining. Purchase digital gift cards for Bleu Provence restaurant in Naples, Florida.",
  },
  "/menu": {
    title: "Menu | Bleu Provence French Restaurant Naples FL",
    description:
      "Explore our authentic French menu featuring Provence specialties, seasonal dishes, and farm-to-table cuisine at Bleu Provence in Naples.",
  },
  "/farm": {
    title: "Our Farm | Bleu Provence French Restaurant Naples FL",
    description:
      "Discover our organic farm supplying fresh ingredients daily. Farm-to-table dining at Bleu Provence in Naples, Florida.",
  },
  "/spaces": {
    title: "Private Events | Bleu Provence French Restaurant Naples FL",
    description:
      "Host your special events at Bleu Provence. Private dining rooms and event spaces available for parties, weddings, and corporate gatherings.",
  },
  "/blog": {
    title: "News & Events | Bleu Provence French Restaurant Naples FL",
    description:
      "Stay updated with the latest news, events, recipes, and stories from Bleu Provence restaurant in Naples, Florida.",
  },
  "/404": {
    title: "Page Not Found | Bleu Provence",
    description:
      "The page you are looking for does not exist. Return to Bleu Provence homepage.",
  },
};

// Static context values for SSR (no interactivity needed)
const menuContextValue = {
  isMenuOpen: false,
  setIsMenuOpen: () => {},
};

const topbarSliderContextValue = {
  isTopbarSliderVisible: true,
  setIsTopbarSliderVisible: () => {},
};

// App component for SSR (mimics App.tsx but without client-only features)
function PrerenderApp({ url }: { url: string }) {
  return (
    <TopbarSliderContext.Provider value={topbarSliderContextValue}>
      <MenuContext.Provider value={menuContextValue}>
        <StaticRouter location={url}>
          <Routes>
            <Route index element={<Index />} />
            <Route path="giftcard" element={<GiftCard />} />
            <Route path="menu" element={<Menu />} />
            <Route path="farm" element={<Farm />} />
            <Route path="spaces" element={<Spaces />} />
            <Route path="blog" element={<Blog />} />
            <Route path="blog/:slug" element={<BlogPost />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </StaticRouter>
      </MenuContext.Provider>
    </TopbarSliderContext.Provider>
  );
}

export async function prerender(data: { url: string }) {
  const { url } = data;

  // Render the app to HTML (async for Suspense support)
  const html = await renderToStringAsync(<PrerenderApp url={url} />);

  // Get meta for this route
  const meta = routeMeta[url] || routeMeta["/"];

  // Discover links for crawling
  const { parseLinks } = await import("vite-prerender-plugin/parse");
  const links = parseLinks(html);

  return {
    html,
    links: new Set([...staticRoutes, ...blogRoutes, ...links]),
    head: {
      lang: "en",
      title: meta.title,
      elements: new Set([
        {
          type: "meta",
          props: { name: "description", content: meta.description },
        },
        {
          type: "meta",
          props: { property: "og:title", content: meta.title },
        },
        {
          type: "meta",
          props: { property: "og:description", content: meta.description },
        },
      ]),
    },
  };
}
