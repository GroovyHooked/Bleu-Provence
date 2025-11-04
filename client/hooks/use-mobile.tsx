import * as React from "react";

const MOBILE_BREAKPOINT = 768;
const TABLET_BREAKPOINT = 1024;

type DeviceType = {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isLandscape: boolean;
  isPortrait: boolean;
};

export function useWhichDevice(): DeviceType {
  const getDeviceType = (): DeviceType => {
    if (typeof window === "undefined" || typeof navigator === "undefined") {
      return { isMobile: false, isTablet: false, isDesktop: true, isLandscape: true, isPortrait: false };
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    const ua = navigator.userAgent;

    const isMobileUA = /Mobi|Android|iPhone/i.test(ua);
    const isTabletUA = /Tablet|iPad/i.test(ua);

    const isMobileWidth = width < MOBILE_BREAKPOINT;
    const isTabletWidth =
      width >= MOBILE_BREAKPOINT && width < TABLET_BREAKPOINT;

    const isMobile = isMobileUA || isMobileWidth;
    const isTablet = isTabletUA || (!isMobileUA && isTabletWidth);
    const isDesktop = !isMobile && !isTablet;

    const isLandscape = width > height;
    const isPortrait = !isLandscape;

    return { isMobile, isTablet, isDesktop, isLandscape, isPortrait };
  };

  const [deviceType, setDeviceType] = React.useState<DeviceType>(getDeviceType);

  React.useEffect(() => {
    if (typeof window === "undefined") return;

    const mobileQuery = window.matchMedia(
      `(max-width: ${MOBILE_BREAKPOINT - 1}px)`,
    );
    const tabletQuery = window.matchMedia(
      `(min-width: ${MOBILE_BREAKPOINT}px) and (max-width: ${TABLET_BREAKPOINT - 1}px)`,
    );
    const desktopQuery = window.matchMedia(
      `(min-width: ${TABLET_BREAKPOINT}px)`,
    );

    const handleChange = () => setDeviceType(getDeviceType());

    handleChange(); // Ensure correct initial value

    [mobileQuery, tabletQuery, desktopQuery].forEach((query) =>
      query.addEventListener
        ? query.addEventListener("change", handleChange)
        : query.addListener(handleChange),
    );

    // Listen to orientation changes and resize events
    window.addEventListener("orientationchange", handleChange);
    window.addEventListener("resize", handleChange);

    return () => {
      [mobileQuery, tabletQuery, desktopQuery].forEach((query) => {
        if (query.removeEventListener) {
          query.removeEventListener("change", handleChange);
        } else {
          query.removeListener(handleChange);
        }
      });
      window.removeEventListener("orientationchange", handleChange);
      window.removeEventListener("resize", handleChange);
    };
  }, []);
  console.log(deviceType);

  return deviceType;
}

// Backward compatibility function
export function useIsMobile() {
  return useWhichDevice().isMobile;
}
