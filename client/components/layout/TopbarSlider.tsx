import { useState, useEffect } from "preact/compat";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";


interface TopbarSliderProps {
  isScrolled: boolean;
  isTopbarSliderVisible: boolean;
  setIsTopbarSliderVisible: (visible: boolean) => void;
}

export const TopbarSlider = ({
  isScrolled,
  isTopbarSliderVisible,
  setIsTopbarSliderVisible,
}: TopbarSliderProps) => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  // Sample slides data - you can replace this with your actual content
  const slides = [
    "20% OFF your entire check daily 5–6pm",
    "New Menu Available - Try our seasonal dishes",
    "Reserve your table for the weekend",
    "Happy Hour: 5 PM - 7 PM daily",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div
      className={cn(
        "inset-x-0 top-0 h-[40px] z-50 bg-brand-navy text-white py-2 overflow-hidden",
        isTopbarSliderVisible ? "fixed" : "hidden",
        !isScrolled && location.pathname === "/giftcard" && "bg-brand-header",
      )}
    >
      <div className="relative h-8">
        <div
          className="absolute top-0 left-0 w-full flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div key={index} className="flex-shrink-0 w-full text-center px-4">
              <span className="text-sm font-800 font-josefin">{slide}</span>
            </div>
          ))}
        </div>
      </div>
      <div
        className="absolute top-0 right-0 flex items-center h-full w-[40px] px-2 cursor-pointer"
        onClick={() => {
          setIsTopbarSliderVisible(false);
        }}
      >
        <X className="h-5 w-5 hover:text-brand-gold" />
      </div>
    </div>
  );
};
