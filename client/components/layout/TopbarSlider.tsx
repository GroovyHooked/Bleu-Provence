import { useState, useEffect, useRef, useCallback } from "preact/hooks";
import type { JSX } from "preact";
import { Link, useLocation } from "react-router-dom";
import { Hand, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUmami } from "@/hooks/useUmami";
import { useTopbarSliderHint } from "@/hooks/useTopbarSliderHint";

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
/** Suppress synthetic click fired right after a completed drag. */
const CLICK_SUPPRESS_MS = 400;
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
  source: "touch" | "pointer" | null;
  id: number | null;
  startX: number;
  /** Slide index captured at gesture start — source of truth for the gesture. */
  startSlide: number;
  deltaX: number;
  didDrag: boolean;
  /** Timestamp (ms) until which synthetic clicks after a drag are suppressed. */
  suppressClickUntil: number;
}

const initialDragState = (): DragState => ({
  active: false,
  source: null,
  id: null,
  startX: 0,
  startSlide: 0,
  deltaX: 0,
  didDrag: false,
  suppressClickUntil: 0,
});

function findTouchById(list: TouchList, id: number): Touch | null {
  for (let i = 0; i < list.length; i++) {
    const touch = list.item(i);
    if (touch && touch.identifier === id) return touch;
  }
  return null;
}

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
  const { isHintVisible, isNudging, dismissHint } = useTopbarSliderHint(
    isTopbarSliderVisible,
  );

  const sliderRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<DragState>(initialDragState());
  const currentSlideRef = useRef(0);
  const isDraggingRef = useRef(false);
  const removeWindowPointerListenersRef = useRef<(() => void) | null>(null);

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

  // Mount / re-show: place track without animation.
  useEffect(() => {
    if (!isTopbarSliderVisible) return;
    applyTransform(currentSlideRef.current, 0, false);
  }, [applyTransform, isTopbarSliderVisible]);

  // Autoplay — paused while dragging or running the onboarding nudge; timer resets when the slide changes.
  useEffect(() => {
    if (isDragging || isNudging || !isTopbarSliderVisible) return;

    const interval = window.setInterval(() => {
      setCurrentSlide((prev) => normalizeSlideIndex(prev + 1, SLIDES.length));
    }, 5000);

    return () => window.clearInterval(interval);
  }, [isDragging, isNudging, isTopbarSliderVisible, currentSlide]);

  const detachWindowPointerListeners = useCallback(() => {
    const cleanup = removeWindowPointerListenersRef.current;
    if (cleanup) {
      cleanup();
      removeWindowPointerListenersRef.current = null;
    }
  }, []);

  const startDrag = useCallback(
    (source: "touch" | "pointer", id: number, clientX: number) => {
      dismissHint();
      const startSlide = currentSlideRef.current;
      const drag = dragRef.current;
      drag.active = true;
      drag.source = source;
      drag.id = id;
      drag.startX = clientX;
      drag.startSlide = startSlide;
      drag.deltaX = 0;
      drag.didDrag = false;
      drag.suppressClickUntil = 0;

      // Cancel any running slide transition so the track responds immediately
      // without delaying or hijacking simple taps/clicks on underlying links.
      applyTransform(startSlide, 0, false);
    },
    [applyTransform, dismissHint],
  );

  const moveDrag = useCallback(
    (clientX: number): boolean => {
      const drag = dragRef.current;
      const deltaX = clientX - drag.startX;
      drag.deltaX = deltaX;

      if (!drag.didDrag && Math.abs(deltaX) >= DRAG_SLOP_PX) {
        drag.didDrag = true;
        isDraggingRef.current = true;
        setIsDragging(true);
      }

      // Visual feedback only after slop — keeps taps crisp.
      if (drag.didDrag) {
        applyTransform(drag.startSlide, deltaX, false);
      }

      return drag.didDrag;
    },
    [applyTransform],
  );

  const endDrag = useCallback(
    (cancelled: boolean) => {
      const drag = dragRef.current;
      // Bail if already settled.
      if (!drag.active) return;

      const deltaX = cancelled ? 0 : drag.deltaX;
      const didDrag = cancelled ? false : drag.didDrag;
      const startSlide = drag.startSlide;

      // Mark inactive and detach window listeners before committing state.
      drag.active = false;
      drag.source = null;
      drag.id = null;
      detachWindowPointerListeners();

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
      drag.suppressClickUntil = didDrag ? Date.now() + CLICK_SUPPRESS_MS : 0;

      isDraggingRef.current = false;
      setIsDragging(false);
    },
    [applyTransform, detachWindowPointerListeners, trackEvent],
  );

  // Use native touch listeners with `{ passive: false }` on touchmove so iOS
  // Safari reliably delivers move/end events without cancelling the gesture or
  // relying on deferred setPointerCapture (flaky in WebKit).
  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;

    const onTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1 || dragRef.current.active) return;
      const touch = event.changedTouches[0];
      if (!touch) return;
      startDrag("touch", touch.identifier, touch.clientX);
    };

    const onTouchMove = (event: TouchEvent) => {
      const drag = dragRef.current;
      if (!drag.active || drag.source !== "touch" || drag.id === null) return;
      const touch =
        findTouchById(event.touches, drag.id) ??
        findTouchById(event.changedTouches, drag.id);
      if (!touch) return;

      const isDraggingNow = moveDrag(touch.clientX);
      if (isDraggingNow && event.cancelable) {
        event.preventDefault();
      }
    };

    const onTouchEnd = (event: TouchEvent) => {
      const drag = dragRef.current;
      if (!drag.active || drag.source !== "touch" || drag.id === null) return;
      if (!findTouchById(event.changedTouches, drag.id)) return;
      endDrag(false);
    };

    const onTouchCancel = (event: TouchEvent) => {
      const drag = dragRef.current;
      if (!drag.active || drag.source !== "touch" || drag.id === null) return;
      if (!findTouchById(event.changedTouches, drag.id)) return;
      endDrag(true);
    };

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchCancel, { passive: true });

    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchCancel);
    };
  }, [startDrag, moveDrag, endDrag, isTopbarSliderVisible]);

  // Clean up any active window pointer listeners on unmount.
  useEffect(() => {
    return () => {
      detachWindowPointerListeners();
    };
  }, [detachWindowPointerListeners]);

  const handlePointerDown = useCallback(
    (event: JSX.TargetedPointerEvent<HTMLDivElement>) => {
      // Touch gestures are handled by the dedicated native touch listeners above
      // for reliable cross-browser behavior (especially iOS Safari).
      if (event.pointerType === "touch") return;
      // Only primary button (left click / pen contact).
      if (event.button !== 0) return;
      if (event.pointerType === "mouse" && event.buttons !== 1) return;
      if (dragRef.current.active) return;

      const pointerId = event.pointerId;
      startDrag("pointer", pointerId, event.clientX);

      // Listen on window instead of calling setPointerCapture inside pointermove:
      // keeps taps/clicks targeting underlying <Link> / <a> elements naturally
      // and tracks drags cleanly even when the cursor leaves the 40px topbar.
      detachWindowPointerListeners();

      const onWindowPointerMove = (moveEvent: PointerEvent) => {
        const drag = dragRef.current;
        if (
          !drag.active ||
          drag.source !== "pointer" ||
          drag.id !== moveEvent.pointerId
        ) {
          return;
        }
        moveDrag(moveEvent.clientX);
      };

      const onWindowPointerUp = (upEvent: PointerEvent) => {
        const drag = dragRef.current;
        if (
          !drag.active ||
          drag.source !== "pointer" ||
          drag.id !== upEvent.pointerId
        ) {
          return;
        }
        endDrag(false);
      };

      const onWindowPointerCancel = (cancelEvent: PointerEvent) => {
        const drag = dragRef.current;
        if (
          !drag.active ||
          drag.source !== "pointer" ||
          drag.id !== cancelEvent.pointerId
        ) {
          return;
        }
        endDrag(true);
      };

      window.addEventListener("pointermove", onWindowPointerMove);
      window.addEventListener("pointerup", onWindowPointerUp);
      window.addEventListener("pointercancel", onWindowPointerCancel);

      removeWindowPointerListenersRef.current = () => {
        window.removeEventListener("pointermove", onWindowPointerMove);
        window.removeEventListener("pointerup", onWindowPointerUp);
        window.removeEventListener("pointercancel", onWindowPointerCancel);
      };
    },
    [startDrag, moveDrag, endDrag, detachWindowPointerListeners],
  );

  // Block the synthetic click that follows a real drag so links don't fire.
  const handleClickCapture = useCallback(
    (event: JSX.TargetedMouseEvent<HTMLDivElement>) => {
      dismissHint();
      if (Date.now() >= dragRef.current.suppressClickUntil) return;
      event.preventDefault();
      event.stopPropagation();
      dragRef.current.suppressClickUntil = 0;
    },
    [dismissHint],
  );

  const normalizedPathname = pathname.replace(/\/+$/, "") || "/";
  const isGiftcardTop = !isScrolled && normalizedPathname === "/giftcard";

  // Keep <meta name="theme-color"> synced for iOS 15-18 Safari, Chrome Android, and other browsers.
  useEffect(() => {
    if (typeof document === "undefined") return;
    const themeColor = isTopbarSliderVisible
      ? isGiftcardTop
        ? "#5D83C6"
        : "#1C284A"
      : "#5D83C6";

    let meta = document.head.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]',
    );
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "theme-color");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", themeColor);
  }, [isTopbarSliderVisible, isGiftcardTop]);

  if (!isTopbarSliderVisible) {
    return (
      <div
        key="topbar-status-tint"
        aria-hidden="true"
        className="ios-header-status-tint"
      />
    );
  }

  return (
    <div
      key="topbar-slider"
      role="region"
      aria-label="Announcements"
      data-nosnippet=""
      className={cn(
        // Opaque background without backdrop-filter so iOS Safari 26+ samples
        // this fixed top bar to tint the Dynamic Island / status bar area to match.
        "fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top,0px)] text-brand-cream border-b border-brand-gold/20",
        isGiftcardTop ? "bg-brand-header" : "bg-brand-navy",
      )}
    >
      <div className="relative h-[40px] w-full flex items-center">
        <div
          ref={sliderRef}
          style={{ touchAction: "none" }}
          className={cn(
            // select-none + no callout/native drag so desktop mouse and iOS Safari
            // touch gestures always move the slider instead of selecting text or
            // triggering link previews/drag-and-drop.
            "relative h-full w-full overflow-hidden select-none [-webkit-touch-callout:none] [&_a]:[-webkit-user-drag:none] [&_a]:[-webkit-touch-callout:none] [&_span]:[-webkit-user-drag:none]",
            isDragging ? "cursor-grabbing" : "cursor-grab",
          )}
          onPointerDown={handlePointerDown}
          onClickCapture={handleClickCapture}
          onWheel={dismissHint}
          onDragStart={(event) => {
            event.preventDefault();
          }}
        >
          <div
            className={cn(
              "relative h-full w-full flex items-center",
              isNudging && "motion-safe:animate-topbar-nudge",
            )}
          >
            <div
              ref={trackRef}
              className="absolute inset-0 w-full flex items-center will-change-transform"
            >
              {SLIDES.map((slide, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-full text-center px-12 truncate"
                >
                  {!slide.href ? (
                    <span
                      className="text-xs md:text-[13px] font-semibold tracking-[0.12em] uppercase font-josefin text-brand-cream/95"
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
                      className="text-xs md:text-[13px] font-semibold tracking-[0.12em] uppercase font-josefin text-brand-cream/95 hover:text-brand-gold underline underline-offset-4 decoration-brand-gold/50 hover:decoration-brand-gold transition-colors"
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
                      className="text-xs md:text-[13px] font-semibold tracking-[0.12em] uppercase font-josefin text-brand-cream/95 hover:text-brand-gold underline underline-offset-4 decoration-brand-gold/50 hover:decoration-brand-gold transition-colors"
                    >
                      {slide.text}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
        <button
          type="button"
          aria-label="Dismiss announcements"
          className={cn(
            "absolute top-0 right-0 flex items-center justify-end h-full pl-5 pr-3 text-brand-cream/75 hover:text-brand-gold transition-colors cursor-pointer bg-gradient-to-l to-transparent",
            isGiftcardTop
              ? "from-brand-header via-brand-header"
              : "from-brand-navy via-brand-navy",
          )}
          onClick={() => {
            dismissHint();
            trackEvent("ui_topbar_click_close");
            setIsTopbarSliderVisible(false);
          }}
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      {isHintVisible && (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-full left-1/2 -translate-x-1/2 mt-2 z-50"
        >
          <div className="relative flex items-center gap-2 whitespace-nowrap rounded-full bg-brand-navy/95 px-4 py-1.5 text-[13px] font-josefin tracking-wide text-brand-cream border border-brand-gold/40 shadow-lg backdrop-blur-sm motion-safe:animate-topbar-hint">
            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-2.5 w-2.5 rotate-45 bg-brand-navy/95 border-l border-t border-brand-gold/40" />
            <Hand
              className={cn(
                "h-4 w-4 text-brand-gold shrink-0",
                isNudging && "motion-safe:animate-topbar-hand-swipe",
              )}
            />
            <span>Drag to browse</span>
          </div>
        </div>
      )}
    </div>
  );
};
