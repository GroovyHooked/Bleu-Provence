import { createContext } from "preact";
import { useContext, useEffect } from "preact/hooks";
import { SITE_URL } from "@/constants/seo";

export interface DocumentHeadOptions {
  title: string;
  description: string;
  canonical?: string;
  jsonLd?: Record<string, any> | null;
}

export interface SSRHeadCollector {
  head: DocumentHeadOptions | null;
}

export const SSRHeadContext = createContext<SSRHeadCollector | null>(null);

function resolveCanonicalUrl(canonical: string): string {
  if (canonical.startsWith("http://") || canonical.startsWith("https://")) {
    return canonical;
  }
  const normalizedPath = canonical.startsWith("/") ? canonical : `/${canonical}`;
  return `${SITE_URL}${normalizedPath}`;
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let element = document.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`,
  );
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

/**
 * Custom hook to manage document metadata (title, description, Open Graph,
 * Twitter Card, canonical, and JSON-LD) across CSR navigation and SSR prerendering.
 */
export function useDocumentHead({
  title,
  description,
  canonical,
  jsonLd,
}: DocumentHeadOptions) {
  const ssrCollector = useContext(SSRHeadContext);

  if (ssrCollector) {
    ssrCollector.head = { title, description, canonical, jsonLd };
  }

  useEffect(() => {
    if (typeof document === "undefined") return;

    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);

    if (canonical !== undefined) {
      const absCanonical = resolveCanonicalUrl(canonical);
      let canonicalEl = document.querySelector<HTMLLinkElement>(
        'link[rel="canonical"]',
      );
      if (!canonicalEl) {
        canonicalEl = document.createElement("link");
        canonicalEl.setAttribute("rel", "canonical");
        document.head.appendChild(canonicalEl);
      }
      canonicalEl.setAttribute("href", absCanonical);
      upsertMeta("property", "og:url", absCanonical);
    }

    let jsonLdEl = document.querySelector<HTMLScriptElement>(
      'script[type="application/ld+json"]',
    );
    if (!jsonLdEl) {
      jsonLdEl = document.createElement("script");
      jsonLdEl.setAttribute("type", "application/ld+json");
      document.head.appendChild(jsonLdEl);
    }
    jsonLdEl.textContent = jsonLd ? JSON.stringify(jsonLd) : "";
  }, [title, description, canonical, jsonLd]);
}
