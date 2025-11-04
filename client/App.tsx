import "./global.css";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { TopbarSliderContext } from "@/components/layout/PageLayout";
import Index from "./pages/Index";
import GiftCard from './pages/GiftCard'
import Menu from './pages/Menu'
import Farm from "./pages/Farm";
import Spaces from "./pages/Spaces";
import Newsletter from "./pages/Newsletter";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const [isTopbarSliderVisible, setIsTopbarSliderVisible] = useState(true);

  useEffect(() => {
    // Check sessionStorage on mount to determine if slider was previously closed in this session
    const wasClosed = sessionStorage.getItem('topbarSliderClosed');
    if (wasClosed === 'true') {
      setIsTopbarSliderVisible(false);
    } else {
      setIsTopbarSliderVisible(true);
    }
  }, []);

  const handleSetTopbarSliderVisible = (visible: boolean) => {
    setIsTopbarSliderVisible(visible);
    if (!visible) {
      // When closed, store in sessionStorage
      sessionStorage.setItem('topbarSliderClosed', 'true');
    }
  };

  return (
    <TopbarSliderContext.Provider value={{ isTopbarSliderVisible, setIsTopbarSliderVisible: handleSetTopbarSliderVisible }}>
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
            <Routes>
              <Route index element={<Index />} />
              <Route path="giftcard" element={<GiftCard />} />
              <Route path="menu" element={<Menu />} />
              <Route path="farm" element={<Farm />} />
              <Route path="spaces" element={<Spaces />} />
              <Route path="newsletter" element={<Newsletter />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </TopbarSliderContext.Provider>
  );
};

createRoot(document.getElementById("root")!).render(<App />);
