import { useMemo, type JSX } from "preact/compat";
import { homeSchema } from "@/schemas/business-schema";
import { PageLayout } from "@/components/layout/PageLayout";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { BackToTopButton } from "@/components/ui/BackToTopButton";

import Hero from "@/pages/home/Hero";
import OurStory from "@/pages/home/OurStory";
import Philosophy from "@/pages/home/Philosophy";
import Farm from "@/pages/home/Farm";
import WineSection from "@/pages/home/Wine";
import Reservation from "@/pages/home/Reservation";
import HomeFaq from "@/pages/home/HomeFaq";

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
        <OurStory />
        <Philosophy />
        <Farm />
        <WineSection />
        <Reservation />
        <HomeFaq />
        <BackToTopButton />
      </PageLayout>
    </>
  );
}
