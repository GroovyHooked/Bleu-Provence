import { useEffect, useState, useCallback, useRef } from "preact/compat";

const MOBILE_SCROLL_PERCENTAGE = 85;
const MOBILE_TIME_ON_PAGE_MS = 45000;

type DeviceType = {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isLandscape: boolean;
  isPortrait: boolean;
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

  // 1. Initialization logic (sessionStorage)
  useEffect(() => {
    // Use sessionStorage for the current session
    if (sessionStorage.getItem("newsletterPopupSeen") === "true") {
      hasTriggeredRef.current = true;
    }
  }, []);

  // 2. Centralized trigger function
  const triggerPopup = useCallback(() => {
    if (!hasTriggeredRef.current && !showPopup) {
      console.log("Popup triggered!");
      sessionStorage.setItem("newsletterPopupSeen", "true");
      hasTriggeredRef.current = true;
      setShowPopup(true);
    }
  }, [showPopup]);

  // 3.Detection logic (runs when deviceType changes)
  useEffect(() => {
    // If the popup has already been displayed, or if the environment is server-side, we stop.
    if (hasTriggeredRef.current || typeof window === "undefined") return;

    let cleanupFunctions: (() => void)[] = [];

    // --- DESKTOP SCENARIO ---
    if (isDesktop) {
      const handleMouseLeave = (event: MouseEvent) => {
        // Detecting when the mouse leaves the window from the top
        if (event.clientY <= threshold) {
          triggerPopup();
        }
      };

      document.addEventListener("mouseleave", handleMouseLeave);
      cleanupFunctions.push(() =>
        document.removeEventListener("mouseleave", handleMouseLeave),
      );
    }

    // --- MOBILE/TABLET SCENARIO ---
    else if (isMobile || isTablet) {
      // a) TIME-based triggering
      const timer = setTimeout(() => {
        triggerPopup();
      }, MOBILE_TIME_ON_PAGE_MS); // 45 seconds

      cleanupFunctions.push(() => clearTimeout(timer));

      // b) Triggering based on SCROLLING
      const handleScroll = () => {
        const scrollHeight = document.documentElement.scrollHeight;
        const viewportHeight = window.innerHeight;
        const scrolledY = window.scrollY;

        const maxScroll = scrollHeight - viewportHeight;

        // Check if the page is scrollable before calculating
        if (maxScroll > 0) {
          const scrollPercent = (scrolledY / maxScroll) * 100;

          if (scrollPercent >= MOBILE_SCROLL_PERCENTAGE) {
            triggerPopup();
            // Remove the earpiece after triggering to scroll
            window.removeEventListener("scroll", handleScroll);
            // On peut aussi retirer la fonction de nettoyage associée ici si on veut
          }
        }
      };

      window.addEventListener("scroll", handleScroll);
      cleanupFunctions.push(() =>
        window.removeEventListener("scroll", handleScroll),
      );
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
