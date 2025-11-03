import { ReactNode, useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { TopbarSlider } from "./TopbarSlider";

type PageLayoutProps = {
  children: ReactNode;
  mainClassName?: string;
};

export const PageLayout = ({ children, mainClassName }: PageLayoutProps) => {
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

  const handleTopbarSliderClose = (isClosed: boolean) => {
    setIsTopbarSliderVisible(!isClosed);
    if (isClosed) {
      // When closed, store in sessionStorage
      sessionStorage.setItem('topbarSliderClosed', 'true');
    }
  };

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
        setIsTopbarSliderVisible={handleTopbarSliderClose}
      />
      <Header
        isTopbarSliderVisible={isTopbarSliderVisible}
      />
      <main className={cn("flex-1", padding(), mainClassName)}>{children}</main>
      <Footer />
    </div>
  );
};
