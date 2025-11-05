export const background = (
  isImageDisplayed: boolean = true,
  webpImage?: string,
  fallbackImage?: string,
  deviceType?:
    | {
        isMobile: boolean;
        isTablet: boolean;
        isDesktop: boolean;
        isLandscape: boolean;
        isPortrait: boolean;
      }
    | undefined,
  opacity1: number = 0.75, // 0.75
  opacity2: number = 0.82, // 0.82
) => {

  if (isImageDisplayed) {
    // Disable backgroundAttachment on mobile, or on tablet in landscape orientation
    const shouldUseFixed =
      !deviceType?.isMobile &&
      !(deviceType?.isTablet && deviceType?.isLandscape);

    return {
      backgroundImage: `linear-gradient(rgba(12, 23, 45, ${opacity1}), rgba(12, 23, 45, ${opacity2})), url(${webpImage}), url(${fallbackImage})`,
      backgroundSize: "cover" as const,
      backgroundPosition: "center" as const,
      ...(shouldUseFixed ? { backgroundAttachment: "fixed" as const } : {}),
    };
  } else {
    return {
      backgroundColor: "rgb(12, 23, 45)",
    };
  }
};
