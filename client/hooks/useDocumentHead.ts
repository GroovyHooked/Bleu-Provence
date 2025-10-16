import { useEffect } from "react";

interface DocumentHeadOptions {
  title: string;
  description: string;
  keywords: string;
}

/**
 * Hook personnalisé pour gérer les métadonnées du document (title, description, keywords)
 * avec restauration automatique lors du démontage du composant
 */
export function useDocumentHead({ title, description, keywords }: DocumentHeadOptions) {
  useEffect(() => {
    const previousTitle = document.title;

    const ensureMeta = (name: string) => {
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
    };

    const descriptionMeta = ensureMeta("description");
    const keywordsMeta = ensureMeta("keywords");

    const previousDescription = descriptionMeta.element.getAttribute("content");
    const previousKeywords = keywordsMeta.element.getAttribute("content");

    document.title = title;
    descriptionMeta.element.setAttribute("content", description);
    keywordsMeta.element.setAttribute("content", keywords);

    return () => {
      document.title = previousTitle;
      if (previousDescription) {
        descriptionMeta.element.setAttribute("content", previousDescription);
      } else if (descriptionMeta.created) {
        descriptionMeta.element.remove();
      } else {
        descriptionMeta.element.removeAttribute("content");
      }

      if (previousKeywords) {
        keywordsMeta.element.setAttribute("content", previousKeywords);
      } else if (keywordsMeta.created) {
        keywordsMeta.element.remove();
      } else {
        keywordsMeta.element.removeAttribute("content");
      }
    };
  }, [title, description, keywords]);
}