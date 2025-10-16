import React from 'react';

interface ImageOptimizedProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  decoding?: 'async' | 'sync' | 'auto';
  sizes?: string;
  width?: number;
  height?: number;
  fetchPriority?: 'high' | 'low' | 'auto';
}

/**
 * Composant ImageOptimized qui fournit automatiquement le format WebP avec fallback
 * pour les navigateurs qui ne le supportent pas
 */
export const ImageOptimized: React.FC<ImageOptimizedProps> = ({
  src,
  alt,
  className,
  loading = 'lazy',
  decoding = 'async',
  sizes,
  width,
  height,
  fetchPriority = 'auto',
  ...props
}) => {
  // Vérifier si c'est une image externe (URL complète)
  const isExternal = src.startsWith('http');
  
  // Générer le chemin WebP pour les images internes
  const getWebPSrc = (imageSrc: string): string => {
    if (isExternal) return imageSrc;
    
    // Remplacer l'extension par .webp
    const lastDotIndex = imageSrc.lastIndexOf('.');
    if (lastDotIndex === -1) return imageSrc;
    
    const basePath = imageSrc.substring(0, lastDotIndex);
    return `${basePath}.webp`;
  };

  const webpSrc = getWebPSrc(src);
  
  // Déterminer le type MIME basé sur l'extension originale
  const getMimeType = (imageSrc: string): string => {
    if (imageSrc.endsWith('.jpg') || imageSrc.endsWith('.jpeg')) return 'image/jpeg';
    if (imageSrc.endsWith('.png')) return 'image/png';
    if (imageSrc.endsWith('.webp')) return 'image/webp';
    return 'image/jpeg'; // fallback par défaut
  };

  const originalMimeType = getMimeType(src);

  // Pour les images externes, utiliser simplement la balise img standard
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
        fetchPriority={fetchPriority}
        {...props}
      />
    );
  }

  return (
    <picture>
      {/* Source WebP - prioritaire pour les navigateurs qui le supportent */}
      <source
        srcSet={webpSrc}
        type="image/webp"
        media={sizes ? `(min-width: 1px)` : undefined}
      />
      {/* Source originale en fallback */}
      <source
        srcSet={src}
        type={originalMimeType}
        media={sizes ? `(min-width: 1px)` : undefined}
      />
      {/* Image de fallback pour les navigateurs très anciens */}
      <img
        src={src}
        alt={alt}
        className={className}
        loading={loading}
        decoding={decoding}
        sizes={sizes}
        width={width}
        height={height}
        fetchPriority={fetchPriority}
        {...props}
      />
    </picture>
  );
};

export default ImageOptimized;