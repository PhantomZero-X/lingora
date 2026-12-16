import type { Metadata } from "next";
import LanguageCards from "@/components/LanguageCards";

export const metadata: Metadata = {
  title: "Travel Phrasebooks — Japanese, English, Mandarin & Italian Phrases",
  description:
    "Essential travel phrases in Japanese, English, Mandarin Chinese, and Italian, grouped by situation with pronunciation and audio.",
  alternates: { canonical: "/phrasebook" },
  openGraph: {
    title: "Travel Phrasebooks | Lingora",
    description:
      "Essential travel phrases in four languages, with pronunciation and audio.",
    url: "/phrasebook",
  },
};

export default function PhrasebookIndex() {
  return (
    <div className="container">
      <div className="page-head">
        <h1>Travel phrasebooks</h1>
        <p className="lede">
          The phrases that get you fed, un-lost, and politely through the day
          — grouped by situation, with listen and copy buttons.
        </p>
      </div>
      <section className="block" aria-label="Choose a phrasebook">
        <LanguageCards hrefFor={(slug) => `/phrasebook/${slug}`} cta="Phrasebook" />
      </section>
    </div>
  );
}
