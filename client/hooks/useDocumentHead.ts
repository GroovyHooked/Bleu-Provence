import { useEffect, useCallback, useMemo } from "preact/hooks";

interface DocumentHeadOptions {
  title: string;
  description: string;
  keywords: string;
  canonical?: string;
}

// SSR guard: check if running in a browser environment
const isBrowser = typeof document !== "undefined";

/**
 * Hook personnalisé pour gérer les métadonnées du document (title, description, keywords)
 * avec restauration automatique lors du démontage du composant
 */
export function useDocumentHead({ title, description, keywords, canonical }: DocumentHeadOptions) {
  // Mémorisation de la fonction ensureMeta pour éviter la recréation à chaque rendu
  const ensureMeta = useCallback((name: string) => {
    if (!isBrowser) {
      return { element: null, created: false };
    }
    let element = document.querySelector<HTMLMetaElement>(
      `meta[name="${name}"]`,
    );
    let created = false;
    if (!element) {
      element = document.createElement("meta");
      element.setAttribute("name", name);
      document.head.appendChild(element);
      created = true;
    }
    return { element, created };
  }, []);

  // Mémorisation des métadonnées précédentes et nouvelles
  const metaData = useMemo(() => {
    if (!isBrowser) {
      return {
        descriptionMeta: { element: null, created: false },
        keywordsMeta: { element: null, created: false },
        previousDescription: null,
        previousKeywords: null,
      };
    }
    const descriptionMeta = ensureMeta("description");
    const keywordsMeta = ensureMeta("keywords");

    const previousDescription = descriptionMeta.element?.getAttribute("content") ?? null;
    const previousKeywords = keywordsMeta.element?.getAttribute("content") ?? null;

    return {
      descriptionMeta,
      keywordsMeta,
      previousDescription,
      previousKeywords,
    };
  }, [ensureMeta]);

  // Gestion du canonical link
  const canonicalData = useMemo(() => {
    if (!isBrowser) {
      return { element: null, created: false, previousHref: null };
    }
    let element = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    let created = false;
    let previousHref: string | null = null;

    if (!element) {
      element = document.createElement("link") as HTMLLinkElement;
      element.setAttribute("rel", "canonical");
      document.head.appendChild(element);
      created = true;
    } else {
      previousHref = element.getAttribute("href");
    }

    return { element, created, previousHref };
  }, []);

  useEffect(() => {
    if (!isBrowser) return;

    const previousTitle = document.title;

    // Application des nouvelles métadonnées
    document.title = title;
    metaData.descriptionMeta.element?.setAttribute("content", description);
    metaData.keywordsMeta.element?.setAttribute("content", keywords);

    if (canonical !== undefined && canonicalData.element) {
      const absCanonical = canonical.startsWith('/') ? `${window.location.origin}${canonical}` : canonical;
      canonicalData.element.setAttribute("href", absCanonical);
    }

    return () => {
      // Restauration des valeurs précédentes
      document.title = previousTitle;

      if (metaData.previousDescription) {
        metaData.descriptionMeta.element?.setAttribute("content", metaData.previousDescription);
      } else if (metaData.descriptionMeta.created) {
        metaData.descriptionMeta.element?.remove();
      } else {
        metaData.descriptionMeta.element?.removeAttribute("content");
      }

      if (metaData.previousKeywords) {
        metaData.keywordsMeta.element?.setAttribute("content", metaData.previousKeywords);
      } else if (metaData.keywordsMeta.created) {
        metaData.keywordsMeta.element?.remove();
      } else {
        metaData.keywordsMeta.element?.removeAttribute("content");
      }

      // Restauration canonical
      if (canonicalData.previousHref !== null && canonicalData.element) {
        canonicalData.element.setAttribute("href", canonicalData.previousHref);
      } else if (canonicalData.created && canonicalData.element) {
        canonicalData.element.remove();
      }
    };
  }, [title, description, keywords, metaData, canonical, canonicalData]);
}