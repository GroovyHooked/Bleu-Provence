import {
  useState,
  createContext,
  useContext,
  useEffect,
  useCallback,
  useMemo,
  lazy,
  Suspense,
} from "preact/compat";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useWhichDevice } from "./hooks/use-mobile";
import { useExitIntent } from "./hooks/useExitIntent";

// const SpeedInsights = lazy(() =>
//   import("@vercel/speed-insights/react").then(
//     ({ SpeedInsights: SpeedInsightsComponent }) => ({
//       default: SpeedInsightsComponent,
//     }),
//   ),
// );

import UmamiAnalytics from "./components/umami/UmamiAnalytics";
import NewsletterPopup from "./components/ui/NewsletterPopup";

import { TopbarSliderContext } from "@/components/layout/PageLayout";

// Not lazy loaded as it is the main page
import Index from "./pages/Index";

// We prevent the browser from natively restoring the scroll when
// clicking on "Back" and "Forward," to let React handle it.
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

const GiftCard = lazy(() => import("./pages/GiftCard"));
const Menu = lazy(() => import("./pages/Menu"));
const Wine = lazy(() => import("./pages/Wine"));
const Farm = lazy(() => import("./pages/Farm"));
const Spaces = lazy(() => import("./pages/Spaces"));
const Blog = lazy(() => import("./pages/Blog"));
const Recipes = lazy(() => import("./pages/Recipes"));
const RecipePost = lazy(() => import("./pages/RecipePost"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Faq = lazy(() => import("./pages/Faq"));
const NotFound = lazy(() => import("./pages/NotFound"));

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

function AppRoutes() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const LoadingFallback = () => (
    <div className="loading-fallback" role="status" aria-live="polite">
      <div className="text-center p-8 text-brand-navy">
        <h1 className="font-display mb-4 text-4xl font-bold">Bleu Provence</h1>
        <p className="">Loading...</p>
      </div>
    </div>
  );

  return (
    <div key={location.key}>
      <Routes location={location}>
        <Route index element={<Index />} />
        <Route
          path="giftcard"
          element={
            <Suspense fallback={<LoadingFallback />}>
              <GiftCard />
            </Suspense>
          }
        />
        <Route
          path="menu"
          element={
            <Suspense fallback={<LoadingFallback />}>
              <Menu />
            </Suspense>
          }
        />
        <Route
          path="wine"
          element={
            <Suspense fallback={<LoadingFallback />}>
              <Wine />
            </Suspense>
          }
        />
        <Route
          path="farm"
          element={
            <Suspense fallback={<LoadingFallback />}>
              <Farm />
            </Suspense>
          }
        />
        <Route
          path="spaces"
          element={
            <Suspense fallback={<LoadingFallback />}>
              <Spaces />
            </Suspense>
          }
        />
        <Route
          path="blog"
          element={
            <Suspense fallback={<LoadingFallback />}>
              <Blog />
            </Suspense>
          }
        />
        <Route
          path="blog/:slug"
          element={
            <Suspense fallback={<LoadingFallback />}>
              <BlogPost />
            </Suspense>
          }
        />
        <Route
          path="recipes"
          element={
            <Suspense fallback={<LoadingFallback />}>
              <Recipes />
            </Suspense>
          }
        />
        <Route
          path="recipes/:slug"
          element={
            <Suspense fallback={<LoadingFallback />}>
              <RecipePost />
            </Suspense>
          }
        />
        <Route
          path="faq"
          element={
            <Suspense fallback={<LoadingFallback />}>
              <Faq />
            </Suspense>
          }
        />
        <Route
          path="*"
          element={
            <Suspense fallback={<LoadingFallback />}>
              <NotFound />
            </Suspense>
          }
        />
      </Routes>
    </div>
  );
}

export default function App() {
  const deviceType = useWhichDevice();
  const { showPopup, hidePopup } = useExitIntent(deviceType, 30);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTopbarSliderVisible, setIsTopbarSliderVisible] = useState(true);
  const [shouldLoadAnalytics, setShouldLoadAnalytics] = useState(false);

  useEffect(() => {
    // Check sessionStorage on mount to determine if slider was previously closed in this session
    const wasClosed = sessionStorage.getItem("topbarSliderClosed");
    setIsTopbarSliderVisible(wasClosed !== "true");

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
      // When closed, store in sessionStorage
      sessionStorage.setItem("topbarSliderClosed", "true");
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
            {/* <SpeedInsights /> */}
            <UmamiAnalytics />
          </Suspense>
        )}
        <BrowserRouter>
          <AppRoutes />
          {showPopup && <NewsletterPopup onClose={hidePopup} />}
        </BrowserRouter>
      </MenuContext.Provider>
    </TopbarSliderContext.Provider>
  );
}
