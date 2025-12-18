import { useEffect, useCallback, useMemo } from "preact/hooks";

interface DocumentHeadOptions {
  title: string;
  description: string;
  canonical?: string;
}

/**
 * Custom hook to manage document metadata (title, description, canonical)
 * with automatic restoration when the component is removed
 */
export function useDocumentHead({ title, description, canonical }: DocumentHeadOptions) {
  // Caching the ensureMeta function to avoid mounting it each time it is rendered
  const ensureMeta = useCallback((name: string) => {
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

  // Storing previous and new metadata
  const metaData = useMemo(() => {
    const descriptionMeta = ensureMeta("description");

    const previousDescription = descriptionMeta.element.getAttribute("content");

    return {
      descriptionMeta,
      previousDescription,
    };
  }, [ensureMeta]);

  // Storing canonical link data
  const canonicalData = useMemo(() => {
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
    const previousTitle = document.title;

    // Setting new metadata
    document.title = title;
    metaData.descriptionMeta.element.setAttribute("content", description);

    if (canonical !== undefined) {
      const absCanonical = canonical.startsWith('/') ? `${window.location.origin}${canonical}` : canonical;
      canonicalData.element.setAttribute("href", absCanonical);
    }

    return () => {
      // Restoring previous metadata
      document.title = previousTitle;

      if (metaData.previousDescription) {
        metaData.descriptionMeta.element.setAttribute("content", metaData.previousDescription);
      } else if (metaData.descriptionMeta.created) {
        metaData.descriptionMeta.element.remove();
      } else {
        metaData.descriptionMeta.element.removeAttribute("content");
      }


      // Restoring canonical
      if (canonicalData.previousHref !== null) {
        canonicalData.element.setAttribute("href", canonicalData.previousHref);
      } else if (canonicalData.created) {
        canonicalData.element.remove();
      }
    };
  }, [title, description, metaData, canonical, canonicalData]);
}