import { renderToString } from "preact-render-to-string";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { MenuContext } from "./lib/menuContext";
import { PageLayout, TopbarSliderContext } from "./components/layout/PageLayout";
import {
  SSRHeadContext,
  type SSRHeadCollector,
  useDocumentHead,
} from "./hooks/useDocumentHead";
import { SSRPostContext, type SSRPostData } from "./lib/ssrPostContext";
import { PAGE_SEO } from "./constants/seo";
import { homeSchema } from "./schemas/business-schema";
import { BackToTopButton } from "./components/ui/BackToTopButton";

import Hero from "./pages/home/Hero";
import OurStory from "./pages/home/OurStory";
import Philosophy from "./pages/home/Philosophy";
import HomeFarm from "./pages/home/Farm";
import WineSection from "./pages/home/Wine";
import Reservation from "./pages/home/Reservation";
import HomeFaq from "./pages/home/HomeFaq";

import Menu from "./pages/Menu";
import Wine from "./pages/Wine";
import Farm from "./pages/Farm";
import Spaces from "./pages/Spaces";
import GiftCard from "./pages/GiftCard";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Recipes from "./pages/Recipes";
import RecipePost from "./pages/RecipePost";
import Faq from "./pages/Faq";
import NotFound from "./pages/NotFound";

const articleModules = import.meta.glob("/client/content/articles/*.mdx", {
  eager: true,
}) as Record<string, { default: any; frontmatter?: Record<string, any> }>;

const eventModules = import.meta.glob("/client/content/events/*.mdx", {
  eager: true,
}) as Record<string, { default: any; frontmatter?: Record<string, any> }>;

const recipeModules = import.meta.glob("/client/content/recipes/*.mdx", {
  eager: true,
}) as Record<string, { default: any; frontmatter?: Record<string, any> }>;

function IndexSSR() {
  useDocumentHead({
    ...PAGE_SEO.home,
    jsonLd: homeSchema,
  });

  return (
    <PageLayout>
      <Hero />
      <OurStory />
      <Philosophy />
      <HomeFarm />
      <WineSection />
      <Reservation />
      <HomeFaq />
      <BackToTopButton />
    </PageLayout>
  );
}

function resolvePostData(url: string): SSRPostData | null {
  if (url.startsWith("/blog/")) {
    const slug = url.slice("/blog/".length).replace(/\/$/, "");
    const mod =
      articleModules[`/client/content/articles/${slug}.mdx`] ??
      eventModules[`/client/content/events/${slug}.mdx`];
    if (mod) {
      return { Content: mod.default, meta: mod.frontmatter ?? {} };
    }
  }
  if (url.startsWith("/recipes/")) {
    const slug = url.slice("/recipes/".length).replace(/\/$/, "");
    const mod = recipeModules[`/client/content/recipes/${slug}.mdx`];
    if (mod) {
      return { Content: mod.default, meta: mod.frontmatter ?? {} };
    }
  }
  return null;
}

function toIsoDate(raw?: string): string {
  if (!raw) return new Date().toISOString().slice(0, 10);
  const match = raw.match(/^\d{4}-\d{2}-\d{2}/);
  if (match) return match[0];
  const parsed = new Date(raw);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toISOString().slice(0, 10);
  }
  return new Date().toISOString().slice(0, 10);
}

export interface PrerenderRoute {
  path: string;
  lastmod: string;
  changefreq: "weekly" | "monthly";
  priority: string;
}

export function getPrerenderRoutes(): PrerenderRoute[] {
  const today = new Date().toISOString().slice(0, 10);

  const staticRoutes: PrerenderRoute[] = [
    { path: "/", lastmod: today, changefreq: "weekly", priority: "1.0" },
    { path: "/menu", lastmod: today, changefreq: "weekly", priority: "0.9" },
    { path: "/wine", lastmod: today, changefreq: "monthly", priority: "0.8" },
    { path: "/farm", lastmod: today, changefreq: "monthly", priority: "0.8" },
    { path: "/spaces", lastmod: today, changefreq: "monthly", priority: "0.8" },
    { path: "/recipes", lastmod: today, changefreq: "weekly", priority: "0.8" },
    { path: "/blog", lastmod: today, changefreq: "weekly", priority: "0.8" },
    { path: "/giftcard", lastmod: today, changefreq: "monthly", priority: "0.8" },
    { path: "/faq", lastmod: today, changefreq: "monthly", priority: "0.7" },
  ];

  const dynamicRoutes: PrerenderRoute[] = [];

  for (const [filePath, mod] of Object.entries(articleModules)) {
    const slug = filePath.split("/").pop()?.replace(".mdx", "");
    if (!slug) continue;
    dynamicRoutes.push({
      path: `/blog/${slug}`,
      lastmod: toIsoDate(mod.frontmatter?.date),
      changefreq: "monthly",
      priority: "0.6",
    });
  }

  for (const [filePath, mod] of Object.entries(eventModules)) {
    const slug = filePath.split("/").pop()?.replace(".mdx", "");
    if (!slug) continue;
    if (mod.frontmatter?.active === false) continue;
    dynamicRoutes.push({
      path: `/blog/${slug}`,
      lastmod: toIsoDate(mod.frontmatter?.startDate ?? mod.frontmatter?.date),
      changefreq: "weekly",
      priority: "0.6",
    });
  }

  for (const [filePath, mod] of Object.entries(recipeModules)) {
    const slug = filePath.split("/").pop()?.replace(".mdx", "");
    if (!slug) continue;
    dynamicRoutes.push({
      path: `/recipes/${slug}`,
      lastmod: toIsoDate(mod.frontmatter?.date),
      changefreq: "monthly",
      priority: "0.6",
    });
  }

  dynamicRoutes.sort((a, b) => a.path.localeCompare(b.path));

  return [...staticRoutes, ...dynamicRoutes];
}

export function render(url: string) {
  const headCollector: SSRHeadCollector = { head: null };
  const ssrPost = resolvePostData(url);

  const topbarSliderValue = {
    isTopbarSliderVisible: true,
    setIsTopbarSliderVisible: () => {},
  };

  const menuValue = {
    isMenuOpen: false,
    setIsMenuOpen: () => {},
  };

  const html = renderToString(
    <SSRHeadContext.Provider value={headCollector}>
      <SSRPostContext.Provider value={ssrPost}>
        <TopbarSliderContext.Provider value={topbarSliderValue}>
          <MenuContext.Provider value={menuValue}>
            <MemoryRouter initialEntries={[url]}>
              <Routes>
                <Route index element={<IndexSSR />} />
                <Route path="giftcard" element={<GiftCard />} />
                <Route path="menu" element={<Menu />} />
                <Route path="wine" element={<Wine />} />
                <Route path="farm" element={<Farm />} />
                <Route path="spaces" element={<Spaces />} />
                <Route path="blog" element={<Blog />} />
                <Route path="blog/:slug" element={<BlogPost />} />
                <Route path="recipes" element={<Recipes />} />
                <Route path="recipes/:slug" element={<RecipePost />} />
                <Route path="faq" element={<Faq />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </MemoryRouter>
          </MenuContext.Provider>
        </TopbarSliderContext.Provider>
      </SSRPostContext.Provider>
    </SSRHeadContext.Provider>,
  );

  return { html, head: headCollector.head };
}
