export const background = (
  webpImage: string,
  fallbackImage: string,
  isMobile: boolean | undefined,
  opacity1: number = 0.75, // 0.75
  opacity2: number = 0.82, // 0.82
) => ({
  backgroundImage: `linear-gradient(rgba(12, 23, 45, ${opacity1}), rgba(12, 23, 45, ${opacity2})), url(${webpImage}), url(${fallbackImage})`,
  backgroundSize: "cover" as const,
  backgroundPosition: "center" as const,
  ...(isMobile ? {} : { backgroundAttachment: "fixed" as const }),
});
