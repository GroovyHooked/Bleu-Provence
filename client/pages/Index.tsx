import { useMemo, lazy, Suspense, type JSX } from "preact/compat";
import { businessSchema } from "@/constants/business-schema";
import { FAQSchema } from "@/constants/faq-schema";
import { PageLayout } from "@/components/layout/PageLayout";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { removeContextFromSchema } from "@/lib/utils";

import Hero from "@/pages/home/Hero";

// Lazy load components below the fold for better LCP
const OurStory = lazy(() => import("@/pages/home/OurStory"));
const Philosophy = lazy(() => import("@/pages/home/Philosophy"));
const Farm = lazy(() => import("@/pages/home/Farm"));
const WineSection = lazy(() => import("@/pages/home/Wine"));
const Reservation = lazy(() => import("@/pages/home/Reservation"));

export default function Index(): JSX.Element {
  const localBusinessSchema = useMemo(() => businessSchema, []);
  const localFAQSchema = useMemo(() => FAQSchema, []);

  const combinedSchema = useMemo(() => ({
    "@context": "https://schema.org",
    "@graph": [
      removeContextFromSchema(localBusinessSchema),
      removeContextFromSchema(localFAQSchema)
    ]
  }), [localBusinessSchema, localFAQSchema]);

  useDocumentHead({
    title:
      "Bleu Provence | French Restaurant Naples FL | Family-Owned Since 1999",
    description:
      "Experience authentic French cuisine at Bleu Provence in Naples, Florida. Family-owned since 1999, featuring Provence specialties, and 3,000+ wine selections.",
    canonical: "/",
    jsonLd: combinedSchema,
  });

  return (
    <>
      <PageLayout>
        <Hero />
        <Suspense fallback={<div className="min-h-[200px] flex items-center justify-center"><div className="text-brand-navy">Loading...</div></div>}>
          <OurStory />
          <Philosophy />
          <Farm />
          <WineSection />
          <Reservation />
        </Suspense>
        <BackToTopButton />
      </PageLayout>
    </>
  );
}
