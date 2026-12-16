import type { Metadata } from "next";
import { Icon } from "@/components/Icons";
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
    <>
      <div className="page-hero">
        <div className="container">
          <p>
            <span className="chip accent">
              <Icon name="chat" />
              Travel essentials
            </span>
          </p>
          <h1>Travel phrasebooks</h1>
          <p className="lede">
            The phrases that get you fed, un-lost, and politely through the day
            — grouped by situation, with listen and copy buttons.
          </p>
        </div>
        <span className="ph-watermark" aria-hidden="true" lang="it">
          Ciao
        </span>
      </div>
      <div className="container">
        <section className="block" aria-label="Choose a phrasebook">
          <div className="section-head">
            <p className="eyebrow">Four languages</p>
            <h2 className="section-title">Choose your destination</h2>
            <p className="section-sub">
              Greetings, food, directions, and shopping — grouped by situation.
            </p>
          </div>
          <LanguageCards hrefFor="/phrasebook" cta="Phrasebook" />
        </section>
      </div>
    </>
  );
}
