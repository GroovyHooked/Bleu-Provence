import { useEffect } from "preact/hooks";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/Reveal";
import { useUmami } from "@/hooks/useUmami";

const NotFound = () => {
  const { trackEvent } = useUmami();
  useEffect(() => {
    document.title = "Page Not Found | Bleu Provence";
  }, []);

  return (
    <PageLayout mainClassName="flex items-center justify-center bg-brand-cream/80">
      <section className="flex flex-col justify-center mx-auto max-w-xl px-4 py-20 text-center md:px-0 min-h-[80vh]">
        <Reveal as="h1" className="text-5xl text-brand-navy">
          404
        </Reveal>
        <Reveal className="mt-4 text-lg text-brand-navy/80">
          The page you are looking for does not exist. Discover the flavors of
          Bleu Provence instead.
        </Reveal>
        <Reveal>
          <Link
            to="/"
            onClick={() => trackEvent('page_not_found_click_home')}
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-brand-button px-6 py-3 font-semibold text-brand-navy shadow-lg shadow-brand-button/40 transition duration-300 hover:-translate-y-0.5 hover:text-white hover:bg-brand-buttonHover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-buttonHover border border-brand-buttonHover"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return Home
          </Link>
        </Reveal>
      </section>
    </PageLayout>
  );
};

export default NotFound;
