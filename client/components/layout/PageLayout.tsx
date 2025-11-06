import {
  ReactNode,
  createContext,
  useContext,
} from "react";
import { cn } from "@/lib/utils";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { TopbarSlider } from "./TopbarSlider";
import { Analytics } from "@vercel/analytics/react";

interface TopbarSliderContextValue {
  isTopbarSliderVisible: boolean;
  setIsTopbarSliderVisible: (isClosed: boolean) => void;
}

export const TopbarSliderContext = createContext<TopbarSliderContextValue | null>(null);

export const useTopbarSlider = (): TopbarSliderContextValue => {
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

  const isOnHomePage = (): boolean => {
    return typeof window !== 'undefined' && window.location.pathname === "/";
  };

  const padding = (): string | undefined => {
    if (isOnHomePage() && isTopbarSliderVisible) return "pt-[40px]";
    if (isOnHomePage() && !isTopbarSliderVisible) return "pt-0";
    if (!isOnHomePage() && isTopbarSliderVisible) return "pt-[105px]";
    if (!isOnHomePage() && !isTopbarSliderVisible) return "pt-[75px]";
    return undefined;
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
