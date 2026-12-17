import {
  useState,
  createContext,
  useContext,
  useEffect,
  useCallback,
  useMemo,
  lazy,
  Suspense,
  type ComponentType,
} from "preact/compat";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useWhichDevice } from "./hooks/use-mobile";
import { useExitIntent } from "./hooks/useExitIntent";
import { preloadBlogPost, preloadRecipePost } from "@/lib/content";

import UmamiAnalytics from "./components/umami/UmamiAnalytics";
import NewsletterPopup from "./components/ui/NewsletterPopup";

import { TopbarSliderContext } from "@/components/layout/PageLayout";

// Not lazy loaded as it is the main page
import Index from "./pages/Index";

// We prevent the browser from natively restoring the scroll when
// clicking on "Back" and "Forward," to let React handle it.
if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

const pageLoaders = {
  giftcard: () => import("./pages/GiftCard"),
  menu: () => import("./pages/Menu"),
  wine: () => import("./pages/Wine"),
  farm: () => import("./pages/Farm"),
  spaces: () => import("./pages/Spaces"),
  blog: () => import("./pages/Blog"),
  recipes: () => import("./pages/Recipes"),
  recipePost: () => import("./pages/RecipePost"),
  blogPost: () => import("./pages/BlogPost"),
  faq: () => import("./pages/Faq"),
  notFound: () => import("./pages/NotFound"),
} as const;

type PageKey = keyof typeof pageLoaders;

const resolvedPages: Partial<Record<PageKey, ComponentType<any>>> = {};

const lazyPages: Record<PageKey, ComponentType<any>> = {
  giftcard: lazy(pageLoaders.giftcard),
  menu: lazy(pageLoaders.menu),
  wine: lazy(pageLoaders.wine),
  farm: lazy(pageLoaders.farm),
  spaces: lazy(pageLoaders.spaces),
  blog: lazy(pageLoaders.blog),
  recipes: lazy(pageLoaders.recipes),
  recipePost: lazy(pageLoaders.recipePost),
  blogPost: lazy(pageLoaders.blogPost),
  faq: lazy(pageLoaders.faq),
  notFound: lazy(pageLoaders.notFound),
};

async function loadPage(key: PageKey): Promise<void> {
  if (resolvedPages[key]) return;
  const mod = await pageLoaders[key]();
  resolvedPages[key] = mod.default;
}

/**
 * Preloads the active route component (and its MDX post if applicable) so
 * both build-time SSR and initial client hydration render synchronously
 * without flashing a Suspense loading fallback.
 */
export async function preloadRoute(rawPath: string): Promise<void> {
  const cleanPath = (rawPath.split(/[?#]/)[0] || "/").replace(/\/+$/, "") || "/";

  if (cleanPath === "/") return;
  if (cleanPath === "/giftcard") return loadPage("giftcard");
  if (cleanPath === "/menu") return loadPage("menu");
  if (cleanPath === "/wine") return loadPage("wine");
  if (cleanPath === "/farm") return loadPage("farm");
  if (cleanPath === "/spaces") return loadPage("spaces");
  if (cleanPath === "/blog") return loadPage("blog");
  if (cleanPath === "/recipes") return loadPage("recipes");
  if (cleanPath === "/faq") return loadPage("faq");

  const blogMatch = cleanPath.match(/^\/blog\/([^/]+)$/);
  if (blogMatch) {
    await Promise.all([
      loadPage("blogPost"),
      preloadBlogPost(decodeURIComponent(blogMatch[1])),
    ]);
    return;
  }

  const recipeMatch = cleanPath.match(/^\/recipes\/([^/]+)$/);
  if (recipeMatch) {
    await Promise.all([
      loadPage("recipePost"),
      preloadRecipePost(decodeURIComponent(recipeMatch[1])),
    ]);
    return;
  }

  await loadPage("notFound");
}

interface MenuContextValue {
  isMenuOpen: boolean;
  setIsMenuOpen: (isOpen: boolean) => void;
}

export const MenuContext = createContext<MenuContextValue | null>(null);

export const useMenu = (): MenuContextValue => {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error("useMenu must be used within a MenuContext Provider");
  }
  return context;
};

const LoadingFallback = () => (
  <div className="loading-fallback" role="status" aria-live="polite">
    <div className="text-center p-8 text-brand-navy">
      <h1 className="font-display mb-4 text-4xl font-bold">Bleu Provence</h1>
      <p className="">Loading...</p>
    </div>
  </div>
);

function renderRoutePage(key: PageKey) {
  const Resolved = resolvedPages[key];
  if (Resolved) {
    return <Resolved />;
  }
  const LazyComponent = lazyPages[key];
  return (
    <Suspense fallback={<LoadingFallback />}>
      <LazyComponent />
    </Suspense>
  );
}

function AppRoutes() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div>
      <Routes location={location}>
        <Route index element={<Index />} />
        <Route path="giftcard" element={renderRoutePage("giftcard")} />
        <Route path="menu" element={renderRoutePage("menu")} />
        <Route path="wine" element={renderRoutePage("wine")} />
        <Route path="farm" element={renderRoutePage("farm")} />
        <Route path="spaces" element={renderRoutePage("spaces")} />
        <Route path="blog" element={renderRoutePage("blog")} />
        <Route path="blog/:slug" element={renderRoutePage("blogPost")} />
        <Route path="recipes" element={renderRoutePage("recipes")} />
        <Route path="recipes/:slug" element={renderRoutePage("recipePost")} />
        <Route path="faq" element={renderRoutePage("faq")} />
        <Route path="*" element={renderRoutePage("notFound")} />
      </Routes>
    </div>
  );
}

export function AppShell() {
  const deviceType = useWhichDevice();
  const { showPopup, hidePopup } = useExitIntent(deviceType, 30);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTopbarSliderVisible, setIsTopbarSliderVisible] = useState(true);
  const [shouldLoadAnalytics, setShouldLoadAnalytics] = useState(false);

  useEffect(() => {
    // Check sessionStorage on mount to determine if slider was previously closed in this session
    try {
      const wasClosed = sessionStorage.getItem("topbarSliderClosed");
      setIsTopbarSliderVisible(wasClosed !== "true");
    } catch {
      // Ignore storage errors in restricted environments
    }

    // Defer Analytics loading to not block LCP
    if (typeof requestIdleCallback !== "undefined") {
      requestIdleCallback(() => setShouldLoadAnalytics(true), {
        timeout: 2000,
      });
    } else {
      setTimeout(() => setShouldLoadAnalytics(true), 2000);
    }
  }, []);

  const handleSetTopBarSliderVisible = useCallback((visible: boolean) => {
    setIsTopbarSliderVisible(visible);
    if (!visible) {
      try {
        sessionStorage.setItem("topbarSliderClosed", "true");
      } catch {
        // Ignore storage errors
      }
    }
  }, []);

  const topbarSliderValue = useMemo(
    () => ({
      isTopbarSliderVisible,
      setIsTopbarSliderVisible: handleSetTopBarSliderVisible,
    }),
    [isTopbarSliderVisible, handleSetTopBarSliderVisible],
  );

  const menuValue = useMemo(
    () => ({ isMenuOpen, setIsMenuOpen }),
    [isMenuOpen],
  );

  return (
    <TopbarSliderContext.Provider value={topbarSliderValue}>
      <MenuContext.Provider value={menuValue}>
        {shouldLoadAnalytics && (
          <Suspense fallback={null}>
            <UmamiAnalytics />
          </Suspense>
        )}
        <AppRoutes />
        {showPopup && <NewsletterPopup onClose={hidePopup} />}
      </MenuContext.Provider>
    </TopbarSliderContext.Provider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
