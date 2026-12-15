import { useCallback } from 'preact/hooks';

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
        switch (routeName) {
          case 'Menu':
            await import('../pages/Menu');
            break;
          case 'Wine':
            await import('../pages/Wine');
            break;
          case 'GiftCard':
            await import('../pages/GiftCard');
            break;
          case 'Farm':
            await import('../pages/Farm');
            break;
          case 'Spaces':
            await import('../pages/Spaces');
            break;
          case 'Blog':
            await import('../pages/Blog');
            break;
          case 'Recipes':
            await import('../pages/Recipes');
            break;
          case 'Faq':
            await import('../pages/Faq');
            break;
          default:
            console.warn(`No prefetch defined for route: ${routeName}`);
            return;
        }
        prefetchedRoutes.add(routeName);
      } catch (error) {
        console.warn(`Failed to prefetch route: ${routeName}`, error);
      }
    };

    // Use `requestIdleCallback` if available; otherwise, use `setTimeout`
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(prefetchPage);
    } else {
      setTimeout(prefetchPage, 100); // Small delay to avoid blocking interaction
    }
  }, []);

  return { prefetchRoute };
};