import { useEffect } from "preact/hooks";

/**
 * Custom hook to inject JSON-LD structured data into the document head.
 * @param data The JSON-LD data object. If null or undefined, no script is injected.
 */
export function useJsonLd(data: Record<string, any> | null | undefined) {
  useEffect(() => {
    if (!data) return;

    // Create script element
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(data);
    
    // Append to head
    document.head.appendChild(script);

    // Cleanup function to remove the script when component unmounts or data changes
    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, [data]);
}
