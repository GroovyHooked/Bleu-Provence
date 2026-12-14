import { useEffect, useCallback, useMemo } from "preact/hooks";

interface DocumentHeadOptions {
  title: string;
  description: string;
  canonical?: string;
  jsonLd?: Record<string, any> | null;
}

// SSR guard: check if running in a browser environment
const isBrowser = typeof document !== "undefined";

/**
 * Custom hook to manage document metadata (title, description, canonical)
 * with automatic restoration when the component is removed
 */
export function useDocumentHead({ title, description, canonical, jsonLd }: DocumentHeadOptions) {
  // Caching the ensureMeta function to avoid mounting it each time it is rendered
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

  // Storing previous and new metadata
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

    const previousDescription = descriptionMeta.element.getAttribute("content");

    return {
      descriptionMeta,
      previousDescription,
    };
  }, [ensureMeta]);

  // Storing canonical link data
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

  // Storing JSON-LD script data
  const jsonLdData = useMemo(() => {
    let element = document.querySelector('script[type="application/ld+json"]') as HTMLScriptElement | null;
    let created = false;
    let previousText: string | null = null;

    if (!element) {
      element = document.createElement("script") as HTMLScriptElement;
      element.setAttribute("type", "application/ld+json");
      document.head.appendChild(element);
      created = true;
    } else {
      previousText = element.textContent || null;
    }

    return { element, created, previousText };
  }, []);

  useEffect(() => {
    if (!isBrowser) return;

    const previousTitle = document.title;

    // Setting new metadata
    document.title = title;
    metaData.descriptionMeta.element.setAttribute("content", description);

    if (canonical !== undefined && canonicalData.element) {
      const absCanonical = canonical.startsWith('/') ? `${window.location.origin}${canonical}` : canonical;
      canonicalData.element.setAttribute("href", absCanonical);
    }

    // Setting JSON-LD (always clear when absent to avoid stale schemas across SPA routes)
    if (jsonLd) {
      jsonLdData.element.textContent = JSON.stringify(jsonLd);
    } else {
      jsonLdData.element.textContent = '';
    }

    return () => {
      // We only restore title during normal useEffect cleanup as document title doesn't break if unset
      document.title = previousTitle;
    };
  }, [title, description, canonical, jsonLd, metaData, canonicalData, jsonLdData]);

  // Clean up elements only on unmount
  useEffect(() => {
    return () => {
      if (metaData.previousDescription) {
        metaData.descriptionMeta.element?.setAttribute("content", metaData.previousDescription);
      } else if (metaData.descriptionMeta.created) {
        metaData.descriptionMeta.element?.remove();
      } else {
        metaData.descriptionMeta.element?.removeAttribute("content");
      }

      // Restoring canonical
      if (canonicalData.previousHref !== null) {
        canonicalData.element.setAttribute("href", canonicalData.previousHref);
      } else if (canonicalData.created && canonicalData.element) {
        canonicalData.element.remove();
      }

      // Restoring JSON-LD
      if (jsonLdData.previousText !== null) {
        jsonLdData.element.textContent = jsonLdData.previousText;
      } else if (jsonLdData.created) {
        jsonLdData.element.remove();
      } else {
        jsonLdData.element.textContent = '';
      }
    };
  }, [metaData, canonicalData, jsonLdData]);
}