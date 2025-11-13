import { useCallback } from 'react';

// Cache pour éviter les prefetchs multiples
const prefetchedRoutes = new Set<string>();

export const usePrefetch = () => {
  const prefetchRoute = useCallback((routeName: string) => {
    // Éviter les prefetchs multiples
    if (prefetchedRoutes.has(routeName)) {
      return;
    }

    const prefetchPage = async () => {
      try {
        await import(`../pages/${routeName}.tsx`);
        prefetchedRoutes.add(routeName);
      } catch (error) {
        console.warn(`Failed to prefetch route: ${routeName}`, error);
      }
    };

    // Utiliser requestIdleCallback si disponible, sinon setTimeout
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(prefetchPage);
    } else {
      setTimeout(prefetchPage, 100); // Petit délai pour éviter de bloquer l'interaction
    }
  }, []);

  return { prefetchRoute };
};