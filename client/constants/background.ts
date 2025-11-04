export const background = (
  isImageDisplayed: boolean = true,
  webpImage?: string,
  fallbackImage?: string,
  deviceType?:
    | { isMobile: boolean; isTablet: boolean; isDesktop: boolean }
    | undefined,
  opacity1: number = 0.75, // 0.75
  opacity2: number = 0.82, // 0.82
) => {
  if (isImageDisplayed) {
    return {
      backgroundImage: `linear-gradient(rgba(12, 23, 45, ${opacity1}), rgba(12, 23, 45, ${opacity2})), url(${webpImage}), url(${fallbackImage})`,
      backgroundSize: "cover" as const,
      backgroundPosition: "center" as const,
      ...(deviceType?.isMobile || deviceType?.isTablet
        ? { "object-fit": "contain" }
        : { backgroundAttachment: "fixed" as const }),
    };
  } else {
    return {
      backgroundColor: "rgb(12, 23, 45)",
    };
  }
};
