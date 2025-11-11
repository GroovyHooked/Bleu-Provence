import { useMemo, lazy, Suspense, useEffect } from "react";
import { businessSchema } from "@/constants/business-schema";
import { PageLayout } from "@/components/layout/PageLayout";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { LazyLoad } from "@/components/LazyLoad";

import Hero from "@/components/layout/home/Hero";

const OurStory = lazy(() => import("../components/layout/home/OurStory"));
const Philosophy = lazy(() => import("../components/layout/home/Philosophy"));
const Farm = lazy(() => import("../components/layout/home/Farm"));
const WineSection = lazy(() => import("../components/layout/home/Wine"));
const Reservation = lazy(() => import("../components/layout/home/Reservation"));

export default function Index(): JSX.Element {
  const localBusinessSchema = useMemo(() => businessSchema(), []);

  useDocumentHead({
    title:
      "Bleu Provence | French Restaurant Naples FL | Family-Owned Since 1999",
    description:
      "Experience authentic French cuisine at Bleu Provence in Naples, Florida. Family-owned since 1999, featuring Provence specialties, farm-to-table dishes, and 3,000+ wine selections.",
    keywords:
      "French restaurant Naples, Bleu Provence, French cuisine Florida, Provence restaurant, farm-to-table Naples, wine cellar, family restaurant, fine dining Naples",
  });

  useEffect(() => {
    const prefetchComponents = () => {
      import("../components/layout/home/OurStory");
      import("../components/layout/home/Philosophy");
      import("../components/layout/home/Farm");
      import("../components/layout/home/Wine");
      import("../components/layout/home/Reservation");
    };

    if ("requestIdleCallback" in window) {
      const handle = window.requestIdleCallback(prefetchComponents);
      return () => window.cancelIdleCallback(handle);
    } else {
      const timeoutId = setTimeout(prefetchComponents, 1); // Fallback for browsers that don't support requestIdleCallback
      return () => clearTimeout(timeoutId);
    }
  }, []);

  return (
    <>
      <PageLayout>
        <Hero />
        <Suspense fallback={<div>Chargement...</div>}>
          <LazyLoad>
            <OurStory />
          </LazyLoad>
          <LazyLoad>
            <Philosophy />
          </LazyLoad>
          <LazyLoad>
            <Farm />
          </LazyLoad>
          <LazyLoad>
            <WineSection />
          </LazyLoad>
          <LazyLoad>
            <Reservation />
          </LazyLoad>
        </Suspense>
      </PageLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
      <BackToTopButton />
    </>
  );
}
