import { FC, useEffect } from "react";

interface ImageOptimizedProps {
  isLCP?: boolean;
  src: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
  decoding?: "async" | "sync" | "auto";
  sizes?: string;
  width?: number;
  height?: number;
  fallbackSrc?: string; // Optional fallback (e.g., JPG/PNG)
  fetchPriority?: "high" | "low" | "auto";
}

export const ImageOptimized: FC<ImageOptimizedProps> = ({
  isLCP = false,
  src,
  alt,
  className,
  loading = "lazy",
  decoding = "async",
  sizes,
  width,
  height,
  fallbackSrc,
  fetchPriority = "auto",
  ...props
}) => {
  useEffect(() => {
    if (isLCP) {
      const link = document.createElement("link");
      link.rel = "preload";
      link.href = src;
      link.as = "image";
      link.type = getMimeType(src);
      link.fetchPriority = "high";
      console.log({ src });

      // Check if an identical <link> already exists
      const existingLink = document.querySelector(`[href="${src}"]`);
      console.log({ existingLink });
      if (existingLink) {
        // Already present → no action required
        return;
      }

      document.head.appendChild(link);
    }
  }, [isLCP, src]);

  const isExternal = src.startsWith("http");

  const getMimeType = (imageSrc: string): string => {
    if (imageSrc.endsWith(".jpg") || imageSrc.endsWith(".jpeg"))
      return "image/jpeg";
    if (imageSrc.endsWith(".png")) return "image/png";
    if (imageSrc.endsWith(".webp")) return "image/webp";
    return "image/jpeg";
  };

  const mimeType = getMimeType(src);
  const fallbackMimeType = fallbackSrc ? getMimeType(fallbackSrc) : mimeType;

  const getFetchPriorityAttr = (priority: string) =>
    priority !== "auto" ? { fetchpriority: priority } : {};

  if (isExternal) {
    return (
      <img
        src={src}
        alt={alt}
        className={className}
        loading={loading}
        decoding={decoding}
        sizes={sizes}
        width={width}
        height={height}
        {...getFetchPriorityAttr(fetchPriority)}
        {...props}
      />
    );
  }

  return (
    <picture>
      {/* Primary source (WebP or original) */}
      <source srcSet={src} type={mimeType} />
      {/* Fallback source (JPG/PNG) */}
      {fallbackSrc && <source srcSet={fallbackSrc} type={fallbackMimeType} />}
      {/* Fallback image */}
      <img
        src={src} // Use WebP as primary if passed
        alt={alt}
        className={className}
        loading={loading}
        decoding={decoding}
        sizes={sizes}
        width={width}
        height={height}
        {...getFetchPriorityAttr(fetchPriority)}
        {...props}
      />
    </picture>
  );
};

export default ImageOptimized;
