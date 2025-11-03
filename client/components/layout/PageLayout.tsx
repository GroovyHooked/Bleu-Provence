import { ReactNode, useState } from "react";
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

  const isOnHomePage = () => {
    return location.pathname === "/";
  };
  const padding = () => {
    isOnHomePage() && isTopbarSliderVisible ? "pt-[40px]" : "pt-[105px]";
    if (isOnHomePage() && isTopbarSliderVisible) {
      console.log("case 1: isOnHomePage() && isTopbarSliderVisible")
      return "pt-[40px]";
    }
    if (isOnHomePage() && !isTopbarSliderVisible) {
      console.log("case 2: isOnHomePage() && !isTopbarSliderVisible")
      return "pt-0"
    }
    if (!isOnHomePage() && isTopbarSliderVisible) {
      console.log("case 3: !isOnHomePage() && isTopbarSliderVisible")
      return "pt-[105px]"
    }
    if (!isOnHomePage() && !isTopbarSliderVisible) {
      console.log("case 4: !isOnHomePage() && !isTopbarSliderVisible")
      return "pt-[75px]"
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <TopbarSlider
        isTopbarSliderVisible={isTopbarSliderVisible}
        setIsTopbarSliderVisible={setIsTopbarSliderVisible}
      />
      <Header
        isTopbarSliderVisible={isTopbarSliderVisible}
        setIsTopbarSliderVisible={setIsTopbarSliderVisible}
      />
      <main className={cn("flex-1", padding(), mainClassName)}>{children}</main>
      <Footer />
    </div>
  );
};
