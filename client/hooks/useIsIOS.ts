import { useState, useEffect } from "preact/hooks";

export const useIsAppleSafari = () => {
  const [isAppleSafari, setIsAppleSafari] = useState(false);
  const [isMobileApple, setIsMobileApple] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    // Detect iOS
    const userAgent = window.navigator.userAgent.toLowerCase();
    const isAppleSafariDevice = /iphone|ipad|ipod|macintosh.*version.*safari/.test(userAgent);
    const isMobileAppleDevice = /iphone|ipad|ipod/.test(userAgent);
    setIsAppleSafari(isAppleSafariDevice);
    setIsMobileApple(isMobileAppleDevice);

    // Detect standalone mode (PWA installed)
    const isStandaloneMode =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as any).standalone ||
      document.referrer.includes("android-app://");

    setIsStandalone(isStandaloneMode);
  }, []);

  return { isAppleSafari, isMobileApple, isStandalone };
};
