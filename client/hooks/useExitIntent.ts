import { useEffect, useState, useCallback, useRef } from "preact/hooks";
import {
  MOBILE_SCROLL_PERCENTAGE,
  MOBILE_TIME_ON_PAGE_MS,
} from "@/constants/constants.ts";

type DeviceType = {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
};
// --------------------------------------------------------------------------

/**
 * Custom hook to detect the intention to leave the site (Exit Intent).
 * @param deviceType - Result of useWhichDevice hook.
 * @param threshold - Pixel margin for desktop detection (upward movement).
 */
export function useExitIntent(deviceType: DeviceType, threshold = 20) {
  const { isDesktop, isMobile, isTablet } = deviceType;
  const [showPopup, setShowPopup] = useState(false);
  const hasTriggeredRef = useRef(false);
  const onTriggerCleanupsRef = useRef<(() => void)[]>([]);

  // 1. Initialization logic (sessionStorage)
  useEffect(() => {
    // Use sessionStorage for the current session (guarded)
    try {
      if (typeof window !== "undefined" && "sessionStorage" in window) {
        if (sessionStorage.getItem("newsletterPopupSeen") === "true") {
          hasTriggeredRef.current = true;
        }
      }
    } catch (e) {
      // Ignore storage errors (e.g., privacy mode)
    }
  }, []);

  // 2. Centralized trigger function
  const triggerPopup = useCallback(() => {
    if (!hasTriggeredRef.current && !showPopup) {
      console.log("Popup triggered!");
      // Persist trigger state (guarded)
      try {
        if (typeof window !== "undefined" && "sessionStorage" in window) {
          sessionStorage.setItem("newsletterPopupSeen", "true");
        }
      } catch (e) {
        // Ignore storage errors
      }
      hasTriggeredRef.current = true;
      setShowPopup(true);
      // Proactively cleanup timers/listeners when triggered
      onTriggerCleanupsRef.current.forEach((fn) => {
        try {
          fn();
        } catch {}
      });
      onTriggerCleanupsRef.current = [];
    }
  }, [showPopup]);

  // 3.Detection logic (runs when deviceType changes)
  useEffect(() => {
    // If the popup has already been displayed, or if the environment is server-side, we stop.
    if (hasTriggeredRef.current || typeof window === "undefined") return;

    let cleanupFunctions: (() => void)[] = [];
    // reset on-trigger cleanup refs before wiring new listeners/timers
    onTriggerCleanupsRef.current = [];

    // --- DESKTOP SCENARIO ---
    if (isDesktop) {
      const handleMouseOut = (event: MouseEvent) => {
        // Detect when the pointer leaves the document from the top
        const related = (event as MouseEvent).relatedTarget as Node | null;
        if (related === null && event.clientY <= threshold) {
          triggerPopup();
          // remove immediately after triggering
          document.removeEventListener("mouseout", handleMouseOut);
        }
      };

      document.addEventListener("mouseout", handleMouseOut);
      const remove = () => document.removeEventListener("mouseout", handleMouseOut);
      cleanupFunctions.push(remove);
      onTriggerCleanupsRef.current.push(remove);
    }

    // --- MOBILE/TABLET SCENARIO ---
    else if (isMobile || isTablet) {
      // a) TIME-based triggering
      const timer = setTimeout(() => {
        triggerPopup();
        clearTimeout(timer);
      }, MOBILE_TIME_ON_PAGE_MS); // 45 seconds

      const clearTimer = () => clearTimeout(timer);
      cleanupFunctions.push(clearTimer);
      onTriggerCleanupsRef.current.push(clearTimer);

      // Throttle utility to limit scroll handler frequency
      const throttle = <T extends (...args: unknown[]) => void>(fn: T, ms: number) => {
        let lastCall = 0;
        return (...args: Parameters<T>) => {
          const now = Date.now();
          if (now - lastCall >= ms) {
            lastCall = now;
            fn(...args);
          }
        };
      };

      // b) Triggering based on SCROLLING (throttled to max 1 call per 100ms)
      const handleScroll = throttle(() => {
        const scrollHeight = document.documentElement.scrollHeight;
        const viewportHeight = window.innerHeight;
        const scrolledY = window.scrollY;

        const maxScroll = scrollHeight - viewportHeight;

        // Check if the page is scrollable before calculating
        if (maxScroll > 0) {
          const scrollPercent = (scrolledY / maxScroll) * 100;

          if (scrollPercent >= MOBILE_SCROLL_PERCENTAGE) {
            triggerPopup();
            // Remove the listener after triggering
            window.removeEventListener("scroll", handleScroll);
          }
        }
      }, 100);

      window.addEventListener("scroll", handleScroll, { passive: true });
      const removeScroll = () => window.removeEventListener("scroll", handleScroll);
      cleanupFunctions.push(removeScroll);
      onTriggerCleanupsRef.current.push(removeScroll);
    }

    // 4. Unified cleaning function
    return () => {
      cleanupFunctions.forEach((cleanup) => cleanup());
    };
  }, [isDesktop, isMobile, isTablet, threshold, triggerPopup]);

  const hidePopup = useCallback(() => {
    setShowPopup(false);
  }, []);

  return { showPopup, hidePopup };
}
