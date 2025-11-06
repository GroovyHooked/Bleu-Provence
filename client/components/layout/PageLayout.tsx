import {
  ReactNode,
  useState,
  useEffect,
  createContext,
  useContext,
} from "react";
import { cn } from "@/lib/utils";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { TopbarSlider } from "./TopbarSlider";
import { Analytics } from "@vercel/analytics/react";

export const TopbarSliderContext = createContext<{
  isTopbarSliderVisible: boolean;
  setIsTopbarSliderVisible: (isClosed: boolean) => void;
} | null>(null);

export const useTopbarSlider = () => {
  const context = useContext(TopbarSliderContext);
  if (!context) {
    throw new Error(
      "useTopbarSlider must be used within a TopbarSliderContext Provider",
    );
  }
  return context;
};

type PageLayoutProps = {
  children: ReactNode;
  mainClassName?: string;
};

export const PageLayout = ({ children, mainClassName }: PageLayoutProps) => {
  const { isTopbarSliderVisible, setIsTopbarSliderVisible } = useTopbarSlider();

  const isOnHomePage = () => {
    return location.pathname === "/";
  };

  const padding = () => {
    if (isOnHomePage() && isTopbarSliderVisible) return "pt-[40px]";
    if (isOnHomePage() && !isTopbarSliderVisible) return "pt-0";
    if (!isOnHomePage() && isTopbarSliderVisible) return "pt-[105px]";
    if (!isOnHomePage() && !isTopbarSliderVisible) return "pt-[75px]";
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <TopbarSlider
        isTopbarSliderVisible={isTopbarSliderVisible}
        setIsTopbarSliderVisible={setIsTopbarSliderVisible}
      />
      <Header isTopbarSliderVisible={isTopbarSliderVisible} />
      <main className={cn("flex-1", padding(), mainClassName)}>
        {children}
        <Analytics />
      </main>
      <Footer />
    </div>
  );
};
