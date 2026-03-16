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
    if (import.meta.env.DEV || !window.location.href.includes("bleuprovencenaples.com")) {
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
        window.umami.track(eventName, eventData)
      }
    } catch (error) {
      // Fail silently in production
      console.error('Umami tracking error:', error);
    }
  }, []);

  return { trackEvent };
};
