import { useState, useEffect, useRef, useCallback } from "preact/hooks";
import type { JSX } from "preact";
import { Link, useLocation } from "react-router-dom";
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

const SLIDES: Slide[] = [
  {
    text: "20% OFF your entire check daily 5 PM - 5:30 PM",
    href: "/blog/early-dining",
  },
  {
    text: "Happy Hour: 5 PM - 6 PM daily",
    href: "/blog/happy-hour",
  },
  {
    text: "Christmas Eve Specials",
    href: "/blog/christmas-eve-specials-2026",
  },
  {
    text: "New Year’s Eve Specials",
    href: "/blog/new-years-eve-specials",
  },
  {
    text: "Wagyu Monday: Wagyu Steak Frites for $34.99",
    href: "/blog/wagyu-monday",
  },
  {
    text: "11th Consecutive Wine Spectator Grand Award",
    href: "/blog/bleu-provence-receives-wine-spectators-grand-award",
  },
  {
    text: "Since 1999: The Cariot Family & Spirit of Provence",
    href: "/blog/since-1999-cariot-family-bleu-provence-crayton-cove",
  },
  {
    text: "Meet Chef Gaspard Toulouppe",
    href: "/blog/meet-chef-gaspard-toulouppe",
  },
  {
    text: "5 Provençal Ingredients We Can't Cook Without",
    href: "/blog/five-provencal-ingredients",
  },
  {
    text: "Discover Bleu Provence’s Recipes",
    href: "/recipes",
  },
  {
    text: "Clément Cariot's Sparkling Wine Secrets",
    href: "/blog/unique-sparkling-wines",
  },
];

interface DragState {
  active: boolean;
  pointerId: number | null;
  startX: number;
  /** Slide index captured at pointerdown — source of truth for the gesture. */
  startSlide: number;
  deltaX: number;
  didDrag: boolean;
  suppressClick: boolean;
}

const initialDragState = (): DragState => ({
  active: false,
  pointerId: null,
  startX: 0,
  startSlide: 0,
  deltaX: 0,
  didDrag: false,
  suppressClick: false,
});

function normalizeSlideIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

export const TopbarSlider = ({
  isScrolled,
  isTopbarSliderVisible,
  setIsTopbarSliderVisible,
  setIsMenuOpen,
}: TopbarSliderProps) => {
  const { pathname } = useLocation();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const { trackEvent } = useUmami();

  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<DragState>(initialDragState());
  const currentSlideRef = useRef(0);
  const isDraggingRef = useRef(false);

  /**
   * Single source of truth for the track transform.
   * Kept off React's `style` prop so re-renders never clobber drag offsets
   * and we never wipe `transform` back to the identity (slide 0).
   */
  const applyTransform = useCallback(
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

  // Keep refs aligned with state for event handlers / effects.
  useEffect(() => {
    currentSlideRef.current = currentSlide;
  }, [currentSlide]);

  useEffect(() => {
    isDraggingRef.current = isDragging;
  }, [isDragging]);

  // Initial position + sync when autoplay / external slide changes (not mid-drag).
  useEffect(() => {
    if (isDraggingRef.current || dragRef.current.active) return;
    applyTransform(currentSlide, 0, true);
  }, [currentSlide, applyTransform]);

  // Mount: place track without animation.
  useEffect(() => {
    applyTransform(0, 0, false);
  }, [applyTransform]);

  // Autoplay — paused while dragging; timer resets when the slide changes.
  useEffect(() => {
    if (isDragging || !isTopbarSliderVisible) return;

    const interval = window.setInterval(() => {
      setCurrentSlide((prev) => normalizeSlideIndex(prev + 1, SLIDES.length));
    }, 5000);

    return () => window.clearInterval(interval);
  }, [isDragging, isTopbarSliderVisible, currentSlide]);

  const endDrag = useCallback(
    (captureTarget?: EventTarget | null) => {
      const drag = dragRef.current;
      // Bail if already settled (also blocks re-entry from lostpointercapture).
      if (!drag.active) return;

      const pointerId = drag.pointerId;
      const deltaX = drag.deltaX;
      const didDrag = drag.didDrag;
      const startSlide = drag.startSlide;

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

      let nextIndex = startSlide;
      const didSwipe = didDrag && Math.abs(deltaX) >= SWIPE_THRESHOLD_PX;

      if (didSwipe) {
        // Swipe left → next; swipe right → previous. One slide max per gesture.
        nextIndex = normalizeSlideIndex(
          deltaX < 0 ? startSlide + 1 : startSlide - 1,
          SLIDES.length,
        );
      }

      // Settle visually first, then commit React state.
      applyTransform(nextIndex, 0, true);
      currentSlideRef.current = nextIndex;
      setCurrentSlide(nextIndex);

      // Track completed swipes only (not taps, jitter, or cancelled gestures).
      if (didSwipe && nextIndex !== startSlide) {
        const fromSlide = SLIDES[startSlide];
        const toSlide = SLIDES[nextIndex];
        trackEvent("ui_topbar_swipe", {
          direction: deltaX < 0 ? "next" : "prev",
          from_index: startSlide,
          to_index: nextIndex,
          from_text: fromSlide?.text,
          to_text: toSlide?.text,
          from_href: fromSlide?.href,
          to_href: toSlide?.href,
        });
      }

      drag.deltaX = 0;
      drag.didDrag = false;
      drag.startX = 0;
      drag.startSlide = nextIndex;
      drag.suppressClick = didDrag;

      isDraggingRef.current = false;
      setIsDragging(false);
    },
    [applyTransform, trackEvent],
  );

  const handlePointerDown = useCallback(
    (event: JSX.TargetedPointerEvent<HTMLDivElement>) => {
      // Only primary button (left click / touch / pen contact).
      if (event.button !== 0) return;
      if (event.pointerType === "mouse" && event.buttons !== 1) return;

      const startSlide = currentSlideRef.current;
      const drag = dragRef.current;
      drag.active = true;
      drag.pointerId = event.pointerId;
      drag.startX = event.clientX;
      drag.startSlide = startSlide;
      drag.deltaX = 0;
      drag.didDrag = false;
      drag.suppressClick = false;

      // Do NOT capture the pointer or enter dragging state yet.
      // Capture is deferred to handlePointerMove once the drag slop
      // threshold is crossed.  This lets simple taps/clicks propagate
      // naturally to the underlying <Link> / <a> elements.
      applyTransform(startSlide, 0, false);
    },
    [applyTransform],
  );

  const handlePointerMove = useCallback(
    (event: JSX.TargetedPointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current;
      if (!drag.active || drag.pointerId !== event.pointerId) return;

      const deltaX = event.clientX - drag.startX;
      drag.deltaX = deltaX;

      if (!drag.didDrag && Math.abs(deltaX) >= DRAG_SLOP_PX) {
        drag.didDrag = true;

        // Now that we know this is a real drag, capture the pointer so
        // move/up events keep arriving even if the cursor leaves the element.
        try {
          event.currentTarget.setPointerCapture(event.pointerId);
        } catch {
          // Safari: capture can fail if the element is detached.
        }

        isDraggingRef.current = true;
        setIsDragging(true);
      }

      // Visual feedback only after slop — keeps taps crisp.
      if (drag.didDrag) {
        applyTransform(drag.startSlide, deltaX, false);
      }
    },
    [applyTransform],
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
      // Cancel: snap back to the slide where the gesture started.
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
      role="region"
      aria-label="Announcements"
      data-nosnippet=""
      className={cn(
        "inset-x-0 top-0 h-[40px] z-50 bg-brand-navy text-white py-2 overflow-hidden",
        isTopbarSliderVisible ? "fixed" : "hidden",
        !isScrolled && pathname === "/giftcard" && "bg-brand-header",
      )}
    >
      <div
        className={cn(
          // select-none + no native image/link drag so desktop pointer gestures
          // always move the slider instead of dragging slide text/URLs.
          "relative h-8 touch-pan-y select-none [&_a]:[-webkit-user-drag:none] [&_span]:[-webkit-user-drag:none]",
          isDragging ? "cursor-grabbing" : "cursor-grab",
        )}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onLostPointerCapture={handleLostPointerCapture}
        onClickCapture={handleClickCapture}
        onDragStart={(event) => {
          event.preventDefault();
        }}
      >
        <div
          ref={trackRef}
          className="absolute top-0 left-0 w-full flex will-change-transform"
        >
          {SLIDES.map((slide, index) => (
            <div key={index} className="flex-shrink-0 w-full text-center px-4">
              {!slide.href ? (
                <span
                  className="text-sm font-800 font-josefin"
                  draggable={false}
                >
                  {slide.text}
                </span>
              ) : slide.external ? (
                <a
                  href={slide.href}
                  draggable={false}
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
                  draggable={false}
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
