import { useMemo, lazy, Suspense, type JSX, useEffect } from "preact/compat";
import { businessSchema } from "@/constants/business-schema";
import { PageLayout } from "@/components/layout/PageLayout";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { BackToTopButton } from "@/components/ui/BackToTopButton";

import Hero from "@/components/layout/home/Hero";

// Lazy load components below the fold for better LCP
const OurStory = lazy(() => import("@/components/layout/home/OurStory"));
const Philosophy = lazy(() => import("@/components/layout/home/Philosophy"));
const Farm = lazy(() => import("@/components/layout/home/Farm"));
const WineSection = lazy(() => import("@/components/layout/home/Wine"));
const Reservation = lazy(() => import("@/components/layout/home/Reservation"));

export default function Index(): JSX.Element {
  const localBusinessSchema = useMemo(() => businessSchema(), []);
  const isAdmin =
    typeof window !== "undefined" && localStorage.getItem("admin") === "true";

  useEffect(() => {
    // Fetch home data to ensure 'home' tag is active/cacheable
    if (!import.meta.env.DEV) {
      fetch("/api/home")
        .then((res) => res.json())
        .catch(console.error);
    }
  }, []);

  const handlePurge = async () => {
    if (!confirm("Purge 'home' cache?")) return;
    try {
      const res = await fetch("/api/revalidate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tag: "home" }),
      });
      const json = await res.json();
      if (json.success) {
        alert("Purged 'home' tag successfully!");
        fetch("/api/home?t=" + Date.now()); // Refresh
      } else {
        alert("Purge failed: " + JSON.stringify(json));
      }
    } catch (e) {
      alert("Error purging: " + e);
    }
  };

  useDocumentHead({
    title:
      "Bleu Provence | French Restaurant Naples FL | Family-Owned Since 1999",
    description:
      "Experience authentic French cuisine at Bleu Provence in Naples, Florida. Family-owned since 1999, featuring Provence specialties, and 3,000+ wine selections.",
    canonical: "/",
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
        </Suspense>
        <BackToTopButton />

        {/* Admin Purge */}
        {isAdmin && (
          <div className="fixed bottom-4 right-4 z-50">
            <button
              onClick={handlePurge}
              className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-red-700 transition"
            >
              {/* Inline icon or import RefreshCw if needed. I'll dynamically import or just use text if icon missing? No, I can import RefreshCw */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-refresh-cw"
              >
                <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
                <path d="M21 3v5h-5" />
                <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
                <path d="M3 21v-5h5" />
              </svg>
              Purge Home
            </button>
          </div>
        )}
      </PageLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
    </>
  );
}
