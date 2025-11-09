import { SpeedInsights } from "@vercel/speed-insights/react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect, lazy, Suspense } from "react";
import { TopbarSliderContext } from "@/components/layout/PageLayout";

const Index = lazy(() => import("./pages/Index"));
const GiftCard = lazy(() => import("./pages/GiftCard"));
const Menu = lazy(() => import("./pages/Menu"));
const Farm = lazy(() => import("./pages/Farm"));
const Spaces = lazy(() => import("./pages/Spaces"));
const Newsletter = lazy(() => import("./pages/Newsletter"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

export default function App() {
  const [isTopbarSliderVisible, setIsTopbarSliderVisible] = useState(true);

  useEffect(() => {
    // Check sessionStorage on mount to determine if slider was previously closed in this session
    const wasClosed = sessionStorage.getItem("topbarSliderClosed");
    setIsTopbarSliderVisible(wasClosed !== "true");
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
          <BrowserRouter
            future={{
              v7_startTransition: true,
              v7_relativeSplatPath: true,
            }}
          >
            <Suspense
              fallback={
                <div className="loading-fallback">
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
