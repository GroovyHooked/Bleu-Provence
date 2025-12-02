import { useEffect } from 'preact/compat';

const UmamiAnalytics = () => {
  useEffect(() => {
    if (import.meta.env.DEV) {
      console.log('Umami: Mode développement, tracking désactivé');
      return;
    }

    if (typeof localStorage !== 'undefined' && localStorage.getItem('disableUmami') === 'true') {
      console.log('Umami: Désactivé via localStorage');
      return;
    }

    const umamiUrl = import.meta.env.VITE_UMAMI_URL;
    const websiteId = import.meta.env.VITE_UMAMI_WEBSITE_ID;

    if (!websiteId) {
      console.warn('Umami: Website ID manquant');
      return;
    }

    const script = document.createElement('script');
    script.defer = true;
    script.src = `${umamiUrl}/script.js`;
    script.setAttribute('data-website-id', websiteId);
    
    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  return null;
};

export default UmamiAnalytics;