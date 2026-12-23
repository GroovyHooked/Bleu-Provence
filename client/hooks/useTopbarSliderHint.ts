import { useState, useEffect, useRef, useCallback } from "preact/hooks";

const HINT_STORAGE_KEY = "topbar_slider_hint_seen";
const HINT_DELAY_MS = 700;
const NUDGE_DURATION_MS = 2600;
const HINT_DURATION_MS = 5000;

function readHintSeen(): boolean {
  try {
    return window.localStorage.getItem(HINT_STORAGE_KEY) === "true";
  } catch {
    return true;
  }
}

function markHintSeen(): void {
  try {
    window.localStorage.setItem(HINT_STORAGE_KEY, "true");
  } catch {
    // Ignore storage errors in restricted environments
  }
}

function prefersReducedMotion(): boolean {
  try {
    return (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  } catch {
    return false;
  }
}

interface UseTopbarSliderHintResult {
  isHintVisible: boolean;
  isNudging: boolean;
  dismissHint: () => void;
}

/**
 * Manages a one-time onboarding nudge + tooltip for TopbarSlider.
 * All browser APIs (`localStorage`, `matchMedia`) are accessed inside effects
 * to remain SSR/hydration-safe.
 */
export function useTopbarSliderHint(
  isEnabled: boolean,
): UseTopbarSliderHintResult {
  const [isHintVisible, setIsHintVisible] = useState(false);
  const [isNudging, setIsNudging] = useState(false);

  const hasDismissedRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const scrollCleanupRef = useRef<(() => void) | null>(null);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const detachScrollListener = useCallback(() => {
    if (scrollCleanupRef.current) {
      scrollCleanupRef.current();
      scrollCleanupRef.current = null;
    }
  }, []);

  const dismissHint = useCallback(() => {
    if (hasDismissedRef.current) return;
    hasDismissedRef.current = true;
    clearTimers();
    detachScrollListener();
    markHintSeen();
    setIsNudging(false);
    setIsHintVisible(false);
  }, [clearTimers, detachScrollListener]);

  useEffect(() => {
    if (!isEnabled || hasDismissedRef.current) return;

    if (readHintSeen()) {
      hasDismissedRef.current = true;
      return;
    }

    const onScroll = () => {
      dismissHint();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    scrollCleanupRef.current = () => {
      window.removeEventListener("scroll", onScroll);
    };

    const delayTimer = window.setTimeout(() => {
      if (hasDismissedRef.current) return;

      setIsHintVisible(true);

      if (!prefersReducedMotion()) {
        setIsNudging(true);
        const nudgeTimer = window.setTimeout(() => {
          setIsNudging(false);
        }, NUDGE_DURATION_MS);
        timersRef.current.push(nudgeTimer);
      }

      const endTimer = window.setTimeout(() => {
        dismissHint();
      }, HINT_DURATION_MS);
      timersRef.current.push(endTimer);
    }, HINT_DELAY_MS);

    timersRef.current.push(delayTimer);

    return () => {
      clearTimers();
      detachScrollListener();
    };
  }, [isEnabled, dismissHint, clearTimers, detachScrollListener]);

  return { isHintVisible, isNudging, dismissHint };
}
