import { useCallback } from 'preact/hooks';

declare global {
  interface Window {
    umami?: {
      track: (eventName: string, eventData?: Record<string, any>) => void;
    };
  }
}

export const useUmami = () => {
  const trackEvent = useCallback((eventName: string, eventData?: Record<string, any>) => {
    if (import.meta.env.DEV) {
      console.log('Umami Event:', eventName, eventData);
      return;
    }

    if (typeof localStorage !== 'undefined' && localStorage.getItem('disableUmami') === 'true') {
      console.log(
        "Umami Event disabled via localStorage:",
        eventName,
        eventData,
      );
      return;
    }

    try {
      if (window.umami && typeof window.umami.track === 'function') {
        const track = () => {
          const isPWA = window.matchMedia("(display-mode: standalone)").matches || !!navigator.standalone;
          const name = isPWA ? `pwa_${eventName}` : eventName;
          window.umami.track(name, eventData);
        };

        if ('requestIdleCallback' in window) {
          requestIdleCallback(track, { timeout: 200 });
        } else {
          setTimeout(track, 0);
        }
      }
    } catch (error) {
      // Fail silently in production
      console.error('Umami tracking error:', error);
    }
  }, []);

  return { trackEvent };
};
