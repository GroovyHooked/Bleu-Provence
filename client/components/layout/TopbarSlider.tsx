import { useState, useEffect, useRef, useCallback } from "preact/hooks";
import type { JSX } from "preact";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUmami } from "@/hooks/useUmami";

interface TopbarSliderProps {
  isScrolled: boolean;
  isTopbarSliderVisible: boolean;
  setIsTopbarSliderVisible: (visible: boolean) => void;
  setIsMenuOpen: (open: boolean) => void;
}

interface Slide {
  text: string;
  href?: string;
  external?: boolean;
}

/** Minimum horizontal movement (px) before a gesture counts as a swipe. */
const SWIPE_THRESHOLD_PX = 40;
/** Ignore tiny jitter so taps/clicks still activate links. */
const DRAG_SLOP_PX = 8;
const SLIDE_TRANSITION_MS = 700;

interface DragState {
  active: boolean;
  pointerId: number | null;
  startX: number;
  deltaX: number;
  didDrag: boolean;
  suppressClick: boolean;
}

const initialDragState = (): DragState => ({
  active: false,
  pointerId: null,
  startX: 0,
  deltaX: 0,
  didDrag: false,
  suppressClick: false,
});

export const TopbarSlider = ({
  isScrolled,
  isTopbarSliderVisible,
  setIsTopbarSliderVisible,
  setIsMenuOpen,
}: TopbarSliderProps) => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isDragging, setIsDragging] = useState(false);
  const { trackEvent } = useUmami();

  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<DragState>(initialDragState());
  const currentSlideRef = useRef(currentSlide);
  const settleTimeoutRef = useRef<number | null>(null);

  currentSlideRef.current = currentSlide;

  const slides: Slide[] = [
    {
      text: "20% OFF your entire check daily 5 PM - 5:30 PM",
      href: "/blog/early-dining",
    },
    {
      text: "Happy Hour: 5 PM - 6 PM daily",
      href: "/blog/happy-hour",
    },
    {
      text: "11th Consecutive Wine Spectator Grand Award",
      href: "/blog/bleu-provence-receives-wine-spectators-grand-award",
    },
    {
      text: "Discover Bleu Provence’s Recipes",
      href: "/recipes",
    },
    {
      text: "States of Summer: New Menu Every Week",
      href: "/blog/states-of-summer",
    },
    {
      text: "Clément Cariot's Sparkling Wine Secrets",
      href: "/blog/unique-sparkling-wines",
    },
  ];

  const clearInlineTrackStyles = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    track.style.transition = "";
    track.style.transform = "";
  }, []);

  const setTrackOffset = useCallback(
    (slideIndex: number, offsetPx: number, animate: boolean) => {
      const track = trackRef.current;
      if (!track) return;
      track.style.transition = animate
        ? `transform ${SLIDE_TRANSITION_MS}ms ease-in-out`
        : "none";
      track.style.transform = `translateX(calc(-${slideIndex * 100}% + ${offsetPx}px))`;
    },
    [],
  );

  const clearSettleTimeout = useCallback(() => {
    if (settleTimeoutRef.current !== null) {
      window.clearTimeout(settleTimeoutRef.current);
      settleTimeoutRef.current = null;
    }
  }, []);

  // Autoplay — paused while dragging; timer resets when the slide changes.
  useEffect(() => {
    if (isDragging || !isTopbarSliderVisible) return;

    const interval = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [slides.length, isDragging, isTopbarSliderVisible, currentSlide]);

  useEffect(() => {
    return () => {
      clearSettleTimeout();
    };
  }, [clearSettleTimeout]);

  const endDrag = useCallback(
    (captureTarget?: EventTarget | null) => {
      const drag = dragRef.current;
      // Bail if already settled (also blocks re-entry from lostpointercapture).
      if (!drag.active) return;

      const pointerId = drag.pointerId;
      const deltaX = drag.deltaX;
      const didDrag = drag.didDrag;

      // Mark inactive before releasePointerCapture so lostpointercapture is a no-op.
      drag.active = false;
      drag.pointerId = null;

      if (captureTarget instanceof HTMLElement && pointerId !== null) {
        try {
          if (captureTarget.hasPointerCapture(pointerId)) {
            captureTarget.releasePointerCapture(pointerId);
          }
        } catch {
          // Capture may already be released.
        }
      }

      const slideIndex = currentSlideRef.current;
      let nextIndex = slideIndex;

      if (didDrag && Math.abs(deltaX) >= SWIPE_THRESHOLD_PX) {
        // Swipe left → next; swipe right → previous. One slide max per gesture.
        nextIndex =
          deltaX < 0
            ? (slideIndex + 1) % slides.length
            : (slideIndex - 1 + slides.length) % slides.length;
      }

      // Animate to the settled position, then hand control back to React/Preact.
      setTrackOffset(nextIndex, 0, true);

      if (nextIndex !== slideIndex) {
        setCurrentSlide(nextIndex);
      }

      clearSettleTimeout();
      settleTimeoutRef.current = window.setTimeout(() => {
        clearInlineTrackStyles();
        settleTimeoutRef.current = null;
      }, SLIDE_TRANSITION_MS);

      drag.deltaX = 0;
      drag.didDrag = false;
      drag.startX = 0;
      drag.suppressClick = didDrag;
      setIsDragging(false);
    },
    [clearInlineTrackStyles, clearSettleTimeout, setTrackOffset, slides.length],
  );

  const handlePointerDown = useCallback(
    (event: JSX.TargetedPointerEvent<HTMLDivElement>) => {
      // Only primary button (left click / touch / pen contact).
      if (event.button !== 0) return;
      if (event.pointerType === "mouse" && event.buttons !== 1) return;

      clearSettleTimeout();

      const drag = dragRef.current;
      drag.active = true;
      drag.pointerId = event.pointerId;
      drag.startX = event.clientX;
      drag.deltaX = 0;
      drag.didDrag = false;
      drag.suppressClick = false;

      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Safari edge cases: capture can fail if the element is detached.
      }

      setTrackOffset(currentSlideRef.current, 0, false);
      setIsDragging(true);
    },
    [clearSettleTimeout, setTrackOffset],
  );

  const handlePointerMove = useCallback(
    (event: JSX.TargetedPointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current;
      if (!drag.active || drag.pointerId !== event.pointerId) return;

      const deltaX = event.clientX - drag.startX;
      drag.deltaX = deltaX;

      if (!drag.didDrag && Math.abs(deltaX) >= DRAG_SLOP_PX) {
        drag.didDrag = true;
      }

      // Visual feedback only after slop — keeps taps crisp.
      if (drag.didDrag) {
        setTrackOffset(currentSlideRef.current, deltaX, false);
      }
    },
    [setTrackOffset],
  );

  const handlePointerUp = useCallback(
    (event: JSX.TargetedPointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current;
      if (!drag.active || drag.pointerId !== event.pointerId) return;
      endDrag(event.currentTarget);
    },
    [endDrag],
  );

  const handlePointerCancel = useCallback(
    (event: JSX.TargetedPointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current;
      if (!drag.active || drag.pointerId !== event.pointerId) return;
      // Cancel: snap back, never change slide.
      drag.deltaX = 0;
      drag.didDrag = false;
      endDrag(event.currentTarget);
    },
    [endDrag],
  );

  const handleLostPointerCapture = useCallback(
    (event: JSX.TargetedPointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current;
      if (!drag.active || drag.pointerId !== event.pointerId) return;
      endDrag(event.currentTarget);
    },
    [endDrag],
  );

  // Block the synthetic click that follows a real drag so links don't fire.
  const handleClickCapture = useCallback(
    (event: JSX.TargetedMouseEvent<HTMLDivElement>) => {
      if (!dragRef.current.suppressClick) return;
      event.preventDefault();
      event.stopPropagation();
      dragRef.current.suppressClick = false;
    },
    [],
  );

  return (
    <div
      className={cn(
        "inset-x-0 top-0 h-[40px] z-50 bg-brand-navy text-white py-2 overflow-hidden",
        isTopbarSliderVisible ? "fixed" : "hidden",
        !isScrolled && location.pathname === "/giftcard" && "bg-brand-header",
      )}
    >
      <div
        className={cn(
          "relative h-8 touch-pan-y select-none",
          isDragging ? "cursor-grabbing" : "cursor-grab",
        )}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onLostPointerCapture={handleLostPointerCapture}
        onClickCapture={handleClickCapture}
      >
        <div
          ref={trackRef}
          className="absolute top-0 left-0 w-full flex transition-transform duration-700 ease-in-out will-change-transform"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div key={index} className="flex-shrink-0 w-full text-center px-4">
              {!slide.href ? (
                <span className="text-sm font-800 font-josefin">
                  {slide.text}
                </span>
              ) : slide.external ? (
                <a
                  href={slide.href}
                  onClick={() => {
                    setIsMenuOpen(false);
                    trackEvent("ui_topbar_click_slide", {
                      text: slide.text,
                      href: slide.href,
                    });
                  }}
                  rel="noopener noreferrer"
                  className="text-sm font-800 font-josefin text-brand-cream hover:text-brand-gold underline"
                >
                  {slide.text}
                </a>
              ) : (
                <Link
                  to={slide.href}
                  onClick={() => {
                    setIsMenuOpen(false);
                    trackEvent("ui_topbar_click_slide", {
                      text: slide.text,
                      href: slide.href,
                    });
                  }}
                  className="text-sm font-800 font-josefin text-brand-cream hover:text-brand-gold underline"
                >
                  {slide.text}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
      <div
        className="absolute top-0 right-0 flex items-center h-full w-[40px] px-2 cursor-pointer"
        onClick={() => {
          trackEvent("ui_topbar_click_close");
          setIsTopbarSliderVisible(false);
        }}
      >
        <X className="h-5 w-5 hover:text-brand-gold" />
      </div>
    </div>
  );
};
