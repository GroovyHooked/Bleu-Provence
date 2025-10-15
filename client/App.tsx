import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import GiftCard from './pages/GiftCard'
import Menu from './pages/Menu'
import Farm from "./pages/Farm";
import Spaces from "./pages/Spaces";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter
        future={{
          v7_startTransition: true,
        }}
      >
        <Routes>
          <Route path="/">
            <Route index element={<Index />} />
            <Route path="" element={<Index />} />
          </Route>
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="giftcard">
            <Route index element={<GiftCard />} />
            <Route path="" element={<GiftCard />} />
          </Route>
          <Route path="menu">
            <Route index element={<Menu />} />
            <Route path="" element={<Menu />} />
          </Route>
          <Route path="farm">
            <Route index element={<Farm />} />
            <Route path="" element={<Farm />} />
          </Route>
          <Route path="spaces">
            <Route index element={<Spaces />} />
            <Route path="" element={<Spaces />} />
          </Route>
          <Route path="*">
            <Route index element={<NotFound />} />
            <Route path="" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
