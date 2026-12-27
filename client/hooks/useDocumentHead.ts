import { createContext, createElement, type ComponentChildren } from "preact";
import { useContext, useEffect } from "preact/hooks";
import { SITE_URL } from "@/schemas/schema-constants";

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const DEFAULT_OG_IMAGE_ALT =
  "Authentic Provençal bouillabaisse served at Bleu Provence, a French restaurant in Florida";
export const DEFAULT_ROBOTS =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

export interface DocumentHeadOptions {
  title: string;
  description: string;
  canonical?: string | null;
  robots?: string;
  jsonLd?: Record<string, any> | null;
  ogType?: string;
  ogImage?: string;
  ogImageAlt?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  ogImageType?: string;
  articlePublishedTime?: string;
  articleModifiedTime?: string;
  articleAuthor?: string;
  lcpImage?: string;
}

export interface ResolvedDocumentHead {
  title: string;
  description: string;
  canonical: string | null;
  robots: string;
  jsonLd: Record<string, any> | null;
  ogType: string;
  ogImage: string;
  ogImageAlt: string;
  ogImageWidth: number | null;
  ogImageHeight: number | null;
  ogImageType: string;
  articlePublishedTime: string | null;
  articleModifiedTime: string | null;
  articleAuthor: string | null;
  lcpImage: string | null;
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

export function resolveCanonicalUrl(canonical?: string | null): string | null {
  if (canonical === null) return null;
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

export function resolveAbsoluteUrl(
  url?: string,
  fallback = DEFAULT_OG_IMAGE,
): string {
  if (!url) return fallback;
  if (/^https?:\/\//i.test(url)) return url;
  return `${SITE_URL}${url.startsWith("/") ? url : `/${url}`}`;
}

export function inferImageMimeType(url: string): string {
  const clean = url.split(/[?#]/)[0].toLowerCase();
  if (clean.endsWith(".png")) return "image/png";
  if (clean.endsWith(".webp")) return "image/webp";
  if (clean.endsWith(".gif")) return "image/gif";
  if (clean.endsWith(".svg")) return "image/svg+xml";
  return "image/jpeg";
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

function removeMeta(attr: "name" | "property", key: string) {
  const element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`,
  );
  if (element) {
    element.remove();
  }
}

function upsertCanonical(href: string | null) {
  let element = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  if (href === null) {
    element?.remove();
    return;
  }
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

function upsertJsonLd(jsonLd: Record<string, any> | null | undefined) {
  if (jsonLd === undefined) {
    // Preserve prerendered JSON-LD when client-side schema is not yet loaded
    return;
  }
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
    element.remove();
  }
}

/**
 * SSR-safe hook to manage document metadata (title, description, robots,
 * canonical, Open Graph, Twitter Card, article meta, and JSON-LD).
 * During SSR, writes the resolved head metadata to HeadContext for static HTML
 * injection; on the client, updates document.head inside useEffect.
 */
export function useDocumentHead({
  title,
  description,
  canonical,
  robots = DEFAULT_ROBOTS,
  jsonLd,
  ogType = "website",
  ogImage,
  ogImageAlt,
  ogImageWidth,
  ogImageHeight,
  ogImageType,
  articlePublishedTime,
  articleModifiedTime,
  articleAuthor,
  lcpImage,
}: DocumentHeadOptions) {
  const headCollector = useContext(HeadContext);
  const absCanonical = resolveCanonicalUrl(canonical);
  const absOgImage = resolveAbsoluteUrl(ogImage, DEFAULT_OG_IMAGE);
  const isDefaultOg = absOgImage === DEFAULT_OG_IMAGE;
  const resolvedOgAlt = ogImageAlt || (ogImage ? title : DEFAULT_OG_IMAGE_ALT);
  const resolvedOgType = ogImageType || inferImageMimeType(absOgImage);
  const resolvedOgWidth = ogImageWidth ?? (isDefaultOg ? 1024 : null);
  const resolvedOgHeight = ogImageHeight ?? (isDefaultOg ? 683 : null);

  // Capture head metadata synchronously during SSR
  if (headCollector) {
    headCollector.head = {
      title,
      description,
      canonical: absCanonical,
      robots,
      jsonLd: jsonLd ?? null,
      ogType,
      ogImage: absOgImage,
      ogImageAlt: resolvedOgAlt,
      ogImageWidth: resolvedOgWidth,
      ogImageHeight: resolvedOgHeight,
      ogImageType: resolvedOgType,
      articlePublishedTime: articlePublishedTime ?? null,
      articleModifiedTime: articleModifiedTime ?? null,
      articleAuthor: articleAuthor ?? null,
      lcpImage: lcpImage ?? null,
    };
  }

  useEffect(() => {
    if (typeof document === "undefined") return;

    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", robots);
    upsertCanonical(absCanonical);

    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    if (absCanonical) {
      upsertMeta("property", "og:url", absCanonical);
    } else {
      removeMeta("property", "og:url");
    }
    upsertMeta("property", "og:type", ogType);
    upsertMeta("property", "og:image", absOgImage);
    upsertMeta("property", "og:image:secure_url", absOgImage);
    upsertMeta("property", "og:image:alt", resolvedOgAlt);
    upsertMeta("property", "og:image:type", resolvedOgType);

    if (resolvedOgWidth && resolvedOgHeight) {
      upsertMeta("property", "og:image:width", String(resolvedOgWidth));
      upsertMeta("property", "og:image:height", String(resolvedOgHeight));
    } else {
      removeMeta("property", "og:image:width");
      removeMeta("property", "og:image:height");
    }

    if (ogType === "article" && articlePublishedTime) {
      upsertMeta("property", "article:published_time", articlePublishedTime);
    } else {
      removeMeta("property", "article:published_time");
    }

    if (ogType === "article" && articleModifiedTime) {
      upsertMeta("property", "article:modified_time", articleModifiedTime);
    } else {
      removeMeta("property", "article:modified_time");
    }

    if (ogType === "article" && articleAuthor) {
      upsertMeta("property", "article:author", articleAuthor);
    } else {
      removeMeta("property", "article:author");
    }

    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", absOgImage);
    upsertMeta("name", "twitter:image:alt", resolvedOgAlt);

    upsertJsonLd(jsonLd);
  }, [
    title,
    description,
    robots,
    absCanonical,
    jsonLd,
    ogType,
    absOgImage,
    resolvedOgAlt,
    resolvedOgType,
    resolvedOgWidth,
    resolvedOgHeight,
    articlePublishedTime,
    articleModifiedTime,
    articleAuthor,
  ]);
}
