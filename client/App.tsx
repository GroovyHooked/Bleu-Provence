import { useState, useEffect, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { TopbarSliderContext } from "@/components/layout/PageLayout";

// Not lazy loaded as it is the main page
import Index from "./pages/Index";

const GiftCard = lazy(() => import("./pages/GiftCard"));
const Menu = lazy(() => import("./pages/Menu"));
const Farm = lazy(() => import("./pages/Farm"));
const Spaces = lazy(() => import("./pages/Spaces"));
const Newsletter = lazy(() => import("./pages/Newsletter"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const routesToPrefetch = [
  "GiftCard",
  "Menu",
  "Farm",
  "Spaces",
  "Newsletter",
];

export default function App() {
  const [isTopbarSliderVisible, setIsTopbarSliderVisible] = useState(true);

  useEffect(() => {
    // Check sessionStorage on mount to determine if slider was previously closed in this session
    const wasClosed = sessionStorage.getItem("topbarSliderClosed");
    setIsTopbarSliderVisible(wasClosed !== "true");
  }, []);

  useEffect(() => {
    const prefetchRoutes = () => {
      for (const page of routesToPrefetch) {
        import(`./pages/${page}.tsx`);
      }
    };

    // Safari does not support requestIdleCallback, so we fall back to setTimeout
    if ('requestIdleCallback' in window) {
      const handle = window.requestIdleCallback(prefetchRoutes);
      return () => window.cancelIdleCallback(handle);
    } else {
      const timeoutId = setTimeout(prefetchRoutes, 1);
      return () => clearTimeout(timeoutId);
    }
  }, []);

  const handleSetTopBarSliderVisible = (visible: boolean) => {
    setIsTopbarSliderVisible(visible);
    if (!visible) {
      // When closed, store in sessionStorage
      sessionStorage.setItem("topbarSliderClosed", "true");
    }
  };

  return (
    <TopbarSliderContext.Provider
      value={{
        isTopbarSliderVisible,
        setIsTopbarSliderVisible: handleSetTopBarSliderVisible,
      }}
    >
      <QueryClientProvider client={queryClient}>
        <SpeedInsights />
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Suspense
              fallback={
                <div
                  className="loading-fallback"
                  role="status"
                  aria-live="polite"
                >
                  <div className="text-center p-8 text-brand-navy">
                    <h1 className="font-display mb-4 text-4xl font-bold">
                      Bleu Provence
                    </h1>
                    <p className="">Loading...</p>
                  </div>
                </div>
              }
            >
              <Routes>
                <Route index element={<Index />} />
                <Route path="giftcard" element={<GiftCard />} />
                <Route path="menu" element={<Menu />} />
                <Route path="farm" element={<Farm />} />
                <Route path="spaces" element={<Spaces />} />
                <Route path="newsletter" element={<Newsletter />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </TopbarSliderContext.Provider>
  );
}
