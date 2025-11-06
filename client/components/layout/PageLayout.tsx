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

  const isOnPageMenu = (): boolean => {
    return typeof window !== 'undefined' && window.location.pathname === "/menu";
  };

  const padding = (): string | undefined => {
    if (isOnPageMenu() && isTopbarSliderVisible) return "pt-[105px]";
    if (isOnPageMenu() && !isTopbarSliderVisible) return "pt-[75px]";
    if (isTopbarSliderVisible) return "pt-[40px]";
    if (!isTopbarSliderVisible) return "pt-0";
    return undefined;
  };

  console.log(padding());
  

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <TopbarSlider
        isTopbarSliderVisible={isTopbarSliderVisible}
        setIsTopbarSliderVisible={setIsTopbarSliderVisible}
      />
      <Header
        isOnPageMenu={isOnPageMenu}
        isTopbarSliderVisible={isTopbarSliderVisible}
      />
      <main className={cn("flex-1", padding(), mainClassName)}>
        {children}
        <Analytics />
      </main>
      <Footer />
    </div>
  );
};
