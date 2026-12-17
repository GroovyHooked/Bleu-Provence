import { createContext, createElement, type ComponentChildren } from "preact";
import { useContext, useEffect } from "preact/hooks";
import { SITE_URL } from "@/schemas/schema-constants";

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const DEFAULT_OG_IMAGE_ALT =
  "Authentic Provençal bouillabaisse served at Bleu Provence, a French restaurant in Florida";

export interface DocumentHeadOptions {
  title: string;
  description: string;
  canonical?: string;
  jsonLd?: Record<string, any> | null;
  ogType?: string;
  ogImage?: string;
  ogImageAlt?: string;
}

export interface ResolvedDocumentHead {
  title: string;
  description: string;
  canonical: string;
  jsonLd: Record<string, any> | null;
  ogType: string;
  ogImage: string;
  ogImageAlt: string;
}

export interface HeadCollector {
  head: ResolvedDocumentHead | null;
}

export const HeadContext = createContext<HeadCollector | null>(null);

export function HeadProvider({
  collector,
  children,
}: {
  collector: HeadCollector;
  children: ComponentChildren;
}) {
  return createElement(HeadContext.Provider, { value: collector }, children);
}

export function resolveCanonicalUrl(canonical?: string): string {
  if (!canonical || canonical === "/") {
    return `${SITE_URL}/`;
  }
  if (/^https?:\/\//i.test(canonical)) {
    return canonical === `${SITE_URL}/`
      ? canonical
      : canonical.replace(/\/+$/, "");
  }
  const normalized = canonical.startsWith("/") ? canonical : `/${canonical}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, "")}`;
}

export function resolveAbsoluteUrl(url?: string, fallback = DEFAULT_OG_IMAGE): string {
  if (!url) return fallback;
  if (/^https?:\/\//i.test(url)) return url;
  return `${SITE_URL}${url.startsWith("/") ? url : `/${url}`}`;
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`,
  );
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

function upsertJsonLd(jsonLd: Record<string, any> | null) {
  let element = document.head.querySelector<HTMLScriptElement>(
    'script[type="application/ld+json"]',
  );
  if (jsonLd) {
    if (!element) {
      element = document.createElement("script");
      element.setAttribute("type", "application/ld+json");
      document.head.appendChild(element);
    }
    element.textContent = JSON.stringify(jsonLd);
  } else if (element) {
    element.textContent = "";
  }
}

/**
 * SSR-safe hook to manage document metadata (title, description, canonical,
 * Open Graph, Twitter Card, and JSON-LD).
 * During SSR, writes the resolved head metadata to HeadContext for static HTML
 * injection; on the client, updates document.head inside useEffect.
 */
export function useDocumentHead({
  title,
  description,
  canonical,
  jsonLd = null,
  ogType = "website",
  ogImage,
  ogImageAlt,
}: DocumentHeadOptions) {
  const headCollector = useContext(HeadContext);
  const absCanonical = resolveCanonicalUrl(canonical);
  const absOgImage = resolveAbsoluteUrl(ogImage, DEFAULT_OG_IMAGE);
  const resolvedOgAlt = ogImageAlt || (ogImage ? title : DEFAULT_OG_IMAGE_ALT);

  // Capture head metadata synchronously during SSR
  if (headCollector) {
    headCollector.head = {
      title,
      description,
      canonical: absCanonical,
      jsonLd,
      ogType,
      ogImage: absOgImage,
      ogImageAlt: resolvedOgAlt,
    };
  }

  useEffect(() => {
    if (typeof document === "undefined") return;

    document.title = title;
    upsertMeta("name", "description", description);
    upsertCanonical(absCanonical);

    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", absCanonical);
    upsertMeta("property", "og:type", ogType);
    upsertMeta("property", "og:image", absOgImage);
    upsertMeta("property", "og:image:secure_url", absOgImage);
    upsertMeta("property", "og:image:alt", resolvedOgAlt);

    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", absOgImage);
    upsertMeta("name", "twitter:image:alt", resolvedOgAlt);

    upsertJsonLd(jsonLd);
  }, [
    title,
    description,
    absCanonical,
    jsonLd,
    ogType,
    absOgImage,
    resolvedOgAlt,
  ]);
}