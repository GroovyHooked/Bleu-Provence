import {
  ReactNode,
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";
import { useLocation } from "react-router-dom";
import { knownPaths } from "@/constants/constants";
import { cn } from "@/lib/utils";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { TopbarSlider } from "./TopbarSlider";
import { Analytics } from "@vercel/analytics/react";

interface TopbarSliderContextValue {
  isTopbarSliderVisible: boolean;
  setIsTopbarSliderVisible: (isClosed: boolean) => void;
}

export const TopbarSliderContext =
  createContext<TopbarSliderContextValue | null>(null);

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
  const { pathname } = useLocation();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { isTopbarSliderVisible, setIsTopbarSliderVisible } = useTopbarSlider();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    const onResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const isOnPageMenu = (): boolean => {
    return (
      typeof window !== "undefined" && window.location.pathname === "/menu"
    );
  };

  const isOnPage = {
    home: typeof window !== "undefined" && pathname === "/",
    menu: typeof window !== "undefined" && pathname === "/menu",
    giftcard: typeof window !== "undefined" && pathname === "/giftcard",
    spaces: typeof window !== "undefined" && pathname === "/spaces",
    newsletter: typeof window !== "undefined" && pathname === "/newsletter",
    farm: typeof window !== "undefined" && pathname === "/farm",
    notfound:
      typeof window !== "undefined" && !knownPaths.includes(pathname as any),
  };

  const padding = (): string | undefined => {
    if (isOnPageMenu() && isTopbarSliderVisible) return "pt-[105px]";
    if (isOnPageMenu() && !isTopbarSliderVisible) return "pt-[75px]";
    if (isTopbarSliderVisible) return "pt-[40px]";
    if (!isTopbarSliderVisible) return "pt-0";
    return undefined;
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <TopbarSlider
        isScrolled={isScrolled}
        isTopbarSliderVisible={isTopbarSliderVisible}
        setIsTopbarSliderVisible={setIsTopbarSliderVisible}
      />
      <Header
        isScrolled={isScrolled}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        isOnPage={isOnPage}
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
