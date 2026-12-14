import { type ReactNode, createContext, useContext, useState, useEffect, useCallback, useMemo } from "preact/compat";
import { useLocation } from "react-router-dom";
import { TopbarSlider } from "./TopbarSlider";
import { Header } from "./header/Header";
import { Footer } from "./Footer";

import { cn } from "@/lib/utils";
import { useMenu } from "@/App";
import { knownPaths } from "@/constants/constants";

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

  const { isMenuOpen, setIsMenuOpen } = useMenu();

  const { isTopbarSliderVisible, setIsTopbarSliderVisible } = useTopbarSlider();

  const onScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 10);
  }, [setIsScrolled]);

  const onResize = useCallback(() => {
    if (window.innerWidth >= 768) {
      setIsMenuOpen(false);
    }
  }, [setIsMenuOpen]);

  useEffect(() => {
    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onResize);



    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [onScroll, onResize]);

  const isOnPage = {
    home: typeof window !== "undefined" && pathname === "/",
    menu: typeof window !== "undefined" && pathname === "/menu",
    wine: typeof window !== "undefined" && pathname === "/wine",
    giftcard: typeof window !== "undefined" && pathname === "/giftcard",
    spaces: typeof window !== "undefined" && pathname === "/spaces",
    farm: typeof window !== "undefined" && pathname === "/farm",
    blog: typeof window !== "undefined" && pathname === "/blog",
    recipes: typeof window !== "undefined" && pathname === "/recipes",
    faq: typeof window !== "undefined" && pathname === "/faq",
    notfound:
      typeof window !== "undefined" && !knownPaths.includes(pathname as any),
  };

  const padding = (): string | undefined => {
    if (isOnPage.menu && isTopbarSliderVisible) return "pt-[105px]";
    if (isOnPage.menu && !isTopbarSliderVisible) return "pt-[75px]";
    if (isTopbarSliderVisible) return "pt-[40px]";
    if (!isTopbarSliderVisible) return "pt-0";
    return undefined;
  };

  const topbarSliderValue = useMemo(
    () => ({ isTopbarSliderVisible, setIsTopbarSliderVisible }),
    [isTopbarSliderVisible, setIsTopbarSliderVisible]
  );

  return (
    <TopbarSliderContext.Provider value={topbarSliderValue}>
      <div className="flex min-h-screen flex-col bg-background">
        <TopbarSlider
          isScrolled={isScrolled}
          isTopbarSliderVisible={isTopbarSliderVisible}
          setIsTopbarSliderVisible={setIsTopbarSliderVisible}
          setIsMenuOpen={setIsMenuOpen}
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

        </main>
        <Footer />
      </div>
    </TopbarSliderContext.Provider>
  );
};
