import { useState, useEffect } from "preact/hooks";

export const useWhichBrowser = () => {
  const [isFirefoxDesktop, setIsFirefoxDesktop] = useState(false);
  const [isBraveDesktop, setIsBraveDesktop] = useState(false);
  const [isInAppBrowser, setIsInAppBrowser] = useState(false);
  const [isAppleSafari, setIsAppleSafari] = useState(false);
  const [isMobileApple, setIsMobileApple] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    const userAgent = (
      typeof navigator !== "undefined" ? navigator.userAgent : ""
    ).toLowerCase();

    const isFirefoxDesktop = () =>
      /firefox/i.test(userAgent) &&
      !/android|mobile|iphone|ipad|tablet/i.test(userAgent);
    setIsFirefoxDesktop(isFirefoxDesktop());

    const isBraveDesktop = () =>
      /brave/i.test(userAgent) &&
      !/android|mobile|iphone|ipad|tablet/i.test(userAgent);
    setIsBraveDesktop(isBraveDesktop());

    const isInAppBrowser = () =>
      /fban|fbav|fb_iab|instagram|twitter|line|kakao|alipay|wechat|opera mini/i.test(
        userAgent,
      );
    setIsInAppBrowser(isInAppBrowser());

    // Detect iOS/macOS Safari
    // On iOS, ALL browsers use WebKit, so they should all show the install modal
    const isMobileAppleDevice = /iphone|ipad|ipod/.test(userAgent);
    
    // On macOS, only true Safari (exclude Chrome, Firefox, Edge, Brave, Opera)
    const isMacSafari =
      /macintosh/.test(userAgent) &&
      /safari/.test(userAgent) &&
      !/chrome|chromium|firefox|edg|brave|opera|opr/i.test(userAgent);
    
    const isAppleSafariDevice = isMobileAppleDevice || isMacSafari;
    setIsAppleSafari(isAppleSafariDevice);
    setIsMobileApple(isMobileAppleDevice);

    // Detect standalone mode (PWA installed)
    const isPWAInstalled =
      typeof window !== "undefined"
        ? window.matchMedia("(display-mode: standalone)").matches ||
          !!(navigator as any).standalone
        : false;

    setIsStandalone(isPWAInstalled);
  }, []);

  return {
    isAppleSafari,
    isMobileApple,
    isStandalone,
    isFirefoxDesktop,
    isBraveDesktop,
    isInAppBrowser,
  };
};
