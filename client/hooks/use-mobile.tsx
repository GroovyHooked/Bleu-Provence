import * as React from "react";

const MOBILE_BREAKPOINT = 768;
const TABLET_BREAKPOINT = 1024;

export function useWhichDevice() {
  // useIsMobile
  const [deviceType, setDeviceType] = React.useState<{
    isMobile: boolean;
    isTablet: boolean;
    isDesktop: boolean;
  }>(() => {
    if (typeof window === "undefined")
      return { isMobile: false, isTablet: false, isDesktop: true };

    const width = window.innerWidth;
    return {
      isMobile: width < MOBILE_BREAKPOINT,
      isTablet: width >= MOBILE_BREAKPOINT && width < TABLET_BREAKPOINT,
      isDesktop: width >= TABLET_BREAKPOINT,
    };
  });

  React.useEffect(() => {
    const mobileQuery = window.matchMedia(
      `(max-width: ${MOBILE_BREAKPOINT - 1}px)`,
    );
    const tabletQuery = window.matchMedia(
      `(min-width: ${MOBILE_BREAKPOINT}px) and (max-width: ${TABLET_BREAKPOINT - 1}px)`,
    );
    const desktopQuery = window.matchMedia(
      `(min-width: ${TABLET_BREAKPOINT}px)`,
    );

    const handleChange = () => {
      const width = window.innerWidth;
      setDeviceType({
        isMobile: width < MOBILE_BREAKPOINT,
        isTablet: width >= MOBILE_BREAKPOINT && width < TABLET_BREAKPOINT,
        isDesktop: width >= TABLET_BREAKPOINT,
      });
    };

    // Listen to all queries
    [mobileQuery, tabletQuery, desktopQuery].forEach((query) => {
      if (query.addEventListener) {
        query.addEventListener("change", handleChange);
      } else {
        query.addListener(handleChange);
      }
    });

    return () => {
      [mobileQuery, tabletQuery, desktopQuery].forEach((query) => {
        if (query.removeEventListener) {
          query.removeEventListener("change", handleChange);
        } else {
          query.removeListener(handleChange);
        }
      });
    };
  }, []);

  return deviceType;
}

// Backward compatibility function
export function useIsMobile() {
  const { isMobile } = useWhichDevice();
  return isMobile;
}
