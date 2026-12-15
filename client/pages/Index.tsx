import { useMemo, lazy, Suspense, type JSX } from "preact/compat";
import { homeSchema } from "@/schemas/business-schema";
import { PageLayout } from "@/components/layout/PageLayout";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { BackToTopButton } from "@/components/ui/BackToTopButton";

import Hero from "@/pages/home/Hero";

// Lazy load components below the fold for better LCP
const OurStory = lazy(() => import("@/pages/home/OurStory"));
const Philosophy = lazy(() => import("@/pages/home/Philosophy"));
const Farm = lazy(() => import("@/pages/home/Farm"));
const WineSection = lazy(() => import("@/pages/home/Wine"));
const Reservation = lazy(() => import("@/pages/home/Reservation"));
const HomeFaq = lazy(() => import("@/pages/home/HomeFaq"));

export default function Index(): JSX.Element {
  const jsonLd = useMemo(() => homeSchema, []);

  useDocumentHead({
    title:
      "Bleu Provence | Authentic French Restaurant & Wine Cellar in Naples, FL",
    description:
      "Family-owned since 1999 in Naples, FL. Savor authentic Provençal cuisine sourced from our 65-acre organic farm and an 11-time Wine Spectator Grand Award cellar.",
    canonical: "/",
    jsonLd,
  });

  return (
    <>
      <PageLayout>
        <Hero />
        <Suspense
          fallback={
            <div className="min-h-[200px] flex items-center justify-center">
              <div className="text-brand-navy">Loading...</div>
            </div>
          }
        >
          <OurStory />
          <Philosophy />
          <Farm />
          <WineSection />
          <Reservation />
          <HomeFaq />
        </Suspense>
        <BackToTopButton />
      </PageLayout>
    </>
  );
}
