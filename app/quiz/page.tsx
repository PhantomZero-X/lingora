import type { Metadata } from "next";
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
    <div className="container">
      <div className="page-head">
        <h1>Vocabulary quizzes</h1>
        <p className="lede">
          Ten questions, instant feedback, no mercy. Pick a language and see
          what actually stuck.
        </p>
      </div>
      <section className="block" aria-label="Choose a language for the quiz">
        <LanguageCards hrefFor={(slug) => `/quiz/${slug}`} cta="Quiz" />
      </section>
    </div>
  );
}
