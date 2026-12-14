interface ImageOptimizedProps {
  src: string;
  srcSet?: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: "lazy" | "eager";
  decoding?: "async" | "sync" | "auto";
  sizes?: string;
  width?: number;
  height?: number;
  fallbackSrc?: string; // Optional fallback (e.g., JPG/PNG)
  srcSetFallback?: string; // srcSet for fallback images
  fetchPriority?: "high" | "low" | "auto";
  style?: React.CSSProperties;
}

export const ImageOptimized: React.FC<ImageOptimizedProps> = ({
  src,
  srcSet,
  alt,
  title,
  className,
  loading = "lazy",
  decoding = "async",
  sizes,
  width,
  height,
  fallbackSrc,
  srcSetFallback,
  fetchPriority = "auto",
  ...props
}) => {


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
    priority !== "auto" ? ({ fetchPriority: priority } as any) : {};

  if (isExternal) {
    return (
      <img
        src={src}
        srcSet={srcSet}
        alt={alt}
        title={title}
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
    <picture style={{ display: "contents" }}>
      {/* Primary source (WebP or original) */}
      <source srcSet={srcSet || src} type={mimeType} sizes={sizes} />
      {/* Fallback source (JPG/PNG) */}
      {fallbackSrc && srcSetFallback && (
        <source srcSet={srcSetFallback} type={fallbackMimeType} sizes={sizes} />
      )}
      {/* Fallback image */}
      <img
        src={fallbackSrc || src}
        srcSet={srcSetFallback || srcSet}
        alt={alt}
        title={title}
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
