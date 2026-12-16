import type { Metadata } from "next";
import { Icon } from "@/components/Icons";
import LanguageCards from "@/components/LanguageCards";

export const metadata: Metadata = {
  title: "Language Flashcards — Japanese, English, Mandarin & Italian",
  description:
    "Free vocabulary flashcards for Japanese, English, Mandarin Chinese, and Italian. Flip, listen, shuffle, and track the words you know.",
  alternates: { canonical: "/flashcards" },
  openGraph: {
    title: "Language Flashcards | Lingora",
    description:
      "Free vocabulary flashcards for Japanese, English, Mandarin Chinese, and Italian.",
    url: "/flashcards",
  },
};

export default function FlashcardsIndex() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p>
            <span className="chip accent">
              <Icon name="cards" />
              Vocabulary decks
            </span>
          </p>
          <h1>Flashcards</h1>
          <p className="lede">
            Pick a language and drill its full vocabulary deck. Mark the words
            you know — Lingora remembers them in your browser.
          </p>
        </div>
        <span className="ph-watermark" aria-hidden="true" lang="ja">
          あ
        </span>
      </div>
      <div className="container">
        <section className="block" aria-label="Choose a language for flashcards">
          <div className="section-head">
            <p className="eyebrow">Four languages</p>
            <h2 className="section-title">Choose your deck</h2>
            <p className="section-sub">
              Every word from the course, shuffled and ready to drill.
            </p>
          </div>
          <LanguageCards hrefFor="/flashcards" cta="Flashcards" />
        </section>
      </div>
    </>
  );
}
