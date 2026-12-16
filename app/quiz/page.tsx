import type { Metadata } from "next";
import { Icon } from "@/components/Icons";
import LanguageCards from "@/components/LanguageCards";

export const metadata: Metadata = {
  title: "Vocabulary Quizzes — Japanese, English, Mandarin & Italian",
  description:
    "Test your vocabulary with free multiple-choice quizzes in Japanese, English, Mandarin Chinese, and Italian. Instant feedback and best-score tracking.",
  alternates: { canonical: "/quiz" },
  openGraph: {
    title: "Vocabulary Quizzes | Lingora",
    description:
      "Free multiple-choice vocabulary quizzes in four languages, with instant feedback.",
    url: "/quiz",
  },
};

export default function QuizIndex() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p>
            <span className="chip accent">
              <Icon name="target" />
              Multiple choice
            </span>
          </p>
          <h1>Vocabulary quizzes</h1>
          <p className="lede">
            Ten questions, instant feedback, no mercy. Pick a language and see
            what actually stuck.
          </p>
        </div>
        <span className="ph-watermark" aria-hidden="true">
          ?
        </span>
      </div>
      <div className="container">
        <section className="block" aria-label="Choose a language for the quiz">
          <div className="section-head">
            <p className="eyebrow">Four languages</p>
            <h2 className="section-title">Choose your challenge</h2>
            <p className="section-sub">
              Ten questions each, with your best score saved in this browser.
            </p>
          </div>
          <LanguageCards hrefFor="/quiz" cta="Quiz" />
        </section>
      </div>
    </>
  );
}
