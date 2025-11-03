import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

export const TopbarSlider = ({ isTopbarSliderVisible, setIsTopbarSliderVisible }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Sample slides data - you can replace this with your actual content
  const slides = [
    "Special Offer: 20% off on all wines this week!",
    "New Menu Available - Try our seasonal dishes",
    "Reserve your table for the weekend",
    "Happy Hour: 5 PM - 7 PM daily",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div
      className={cn(
        "inset-x-0 top-0 h-[40px] z-50 bg-brand-navy text-white py-2 overflow-hidden",
        isTopbarSliderVisible ? "fixed" : "hidden",
      )}
    >
      <div className="relative h-8">
        <div
          className="absolute top-0 left-0 w-full flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div key={index} className="flex-shrink-0 w-full text-center px-4">
              <span className="text-sm font-medium">{slide}</span>
            </div>
          ))}
        </div>
      </div>
      <div
        className="absolute top-0 right-0 flex items-center h-full w-[40px] px-2"
        onClick={() => setIsTopbarSliderVisible(false)}
      >
        <X className="h-5 w-5 h-full hover:text-brand-gold" />
      </div>
      {/* <div className="absolute top-0 right-0 h-full flex items-center pr-4">
          x
        </div> */}
    </div>
  );
};
