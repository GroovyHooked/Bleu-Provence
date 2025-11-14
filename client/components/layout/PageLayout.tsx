import { useLocation } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import {
  ReactNode,
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";
import { knownPaths } from "@/constants/constants";
import { cn } from "@/lib/utils";
import { TopbarSlider } from "./TopbarSlider";
import { Header } from "./header/Header";
import { Footer } from "./Footer";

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
    if (isOnPage.menu && isTopbarSliderVisible) return "pt-[105px]";
    if (isOnPage.menu && !isTopbarSliderVisible) return "pt-[75px]";
    if (isTopbarSliderVisible) return "pt-[40px]";
    if (!isTopbarSliderVisible) return "pt-0";
    return undefined;
  };

  return (
    <TopbarSliderContext.Provider
      value={{ isTopbarSliderVisible, setIsTopbarSliderVisible }}
    >
      <MenuContext.Provider value={{ isMenuOpen, setIsMenuOpen }}>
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
      </MenuContext.Provider>
    </TopbarSliderContext.Provider>
  );
};
