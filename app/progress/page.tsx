import type { Metadata } from "next";
import ProgressDashboard from "@/components/ProgressDashboard";
import { LANGUAGES, TOTAL_LESSONS } from "@/lib/languages";

export const metadata: Metadata = {
  title: "Your Learning Progress",
  description:
    "Track completed lessons, known flashcard words, quiz best scores, and your daily study streak across Japanese, English, Mandarin, and Italian.",
  alternates: { canonical: "/progress" },
  robots: { index: false, follow: true },
};

export default function ProgressPage() {
  return (
    <div className="container">
      <div className="page-head">
        <h1>Your progress</h1>
        <p className="lede">
          Stored only in this browser — no account, nothing sent anywhere.
          Clearing site data resets it.
        </p>
      </div>
      <section className="block" aria-label="Progress dashboard">
        <ProgressDashboard
          totalLessons={TOTAL_LESSONS}
          languages={LANGUAGES.map((lang) => ({
            slug: lang.slug,
            name: lang.name,
            accent: lang.accent,
            accentSoft: lang.accentSoft,
            lessonSlugs: lang.lessons.map((l) => l.slug),
            vocabCount: lang.lessons.reduce((n, l) => n + l.vocab.length, 0),
          }))}
        />
      </section>
    </div>
  );
}
