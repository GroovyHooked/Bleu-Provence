import { useMemo, type JSX } from "preact/compat";
import { homeSchema } from "@/schemas/business-schema";
import { PageLayout } from "@/components/layout/PageLayout";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { PAGE_SEO } from "@/constants/seo";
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
    ...PAGE_SEO.home,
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
