import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import LessonList from "@/components/LessonList";
import VocabExplorer from "@/components/VocabExplorer";
import { LANGUAGES, getLanguage } from "@/lib/languages";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return LANGUAGES.map((lang) => ({ lang: lang.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: slug } = await params;
  const lang = getLanguage(slug);
  if (!lang) return {};
  const title = `Learn ${lang.name} Online — Lessons, Flashcards & Quizzes`;
  const description = `Free ${lang.name} course for beginners: ${lang.lessons.length} structured lessons, ${lang.lessons.reduce((n, l) => n + l.vocab.length, 0)} words with pronunciation and examples, flashcards, quizzes, and a travel phrasebook. ${lang.tagline}`;
  return {
    title,
    description,
    alternates: { canonical: `/learn/${lang.slug}` },
    openGraph: { title, description, url: `/learn/${lang.slug}` },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function LanguagePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: slug } = await params;
  const lang = getLanguage(slug);
  if (!lang) notFound();

  const vocabCount = lang.lessons.reduce((n, l) => n + l.vocab.length, 0);
  const phraseCount = lang.lessons.reduce((n, l) => n + l.phrases.length, 0);
  const allVocab = lang.lessons.flatMap((lesson) =>
    lesson.vocab.map((item) => ({ ...item, lessonTitle: lesson.title })),
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `Learn ${lang.name} Online`,
    description: lang.overview,
    url: `${SITE_URL}/learn/${lang.slug}`,
    inLanguage: lang.locale,
    isAccessibleForFree: true,
    provider: { "@type": "Organization", name: "Lingora" },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: `PT${lang.lessons.length}H`,
    },
    syllabusSections: lang.lessons.map((lesson) => ({
      "@type": "Syllabus",
      name: lesson.title,
      description: lesson.description,
      url: `${SITE_URL}/learn/${lang.slug}/${lesson.slug}`,
    })),
  };

  return (
    <div
      className="container"
      style={
        { "--card-accent": lang.accent, "--card-soft": lang.accentSoft } as CSSProperties
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="page-head">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Learn {lang.name}</span>
        </nav>
        <div className="accent-bar" aria-hidden="true" style={{ marginTop: "1rem" }} />
        <h1>
          Learn {lang.name} online{" "}
          <span lang={lang.locale} style={{ color: lang.accent }}>
            {lang.nativeName}
          </span>
        </h1>
        <p className="lede">{lang.overview}</p>
        <p style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginTop: "1.25rem" }}>
          <span className="chip accent">{lang.lessons.length} lessons</span>
          <span className="chip">{vocabCount} words</span>
          <span className="chip">{phraseCount} phrases</span>
          <span className="chip">{lang.speakers}</span>
          <span className="chip">{lang.difficulty}</span>
        </p>
        <p style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
          <Link href={`/learn/${lang.slug}/${lang.lessons[0].slug}`} className="btn">
            Start lesson 1
          </Link>
          <Link href={`/flashcards/${lang.slug}`} className="btn ghost">
            Flashcards
          </Link>
          <Link href={`/quiz/${lang.slug}`} className="btn ghost">
            Take the quiz
          </Link>
          <Link href={`/phrasebook/${lang.slug}`} className="btn ghost">
            Phrasebook
          </Link>
        </p>
      </div>

      <section className="block" aria-labelledby="lessons-title">
        <h2 id="lessons-title">{lang.name} lessons</h2>
        <p className="section-sub">
          Work through them in order — each lesson builds on the last. Mark
          lessons complete to track your progress.
        </p>
        <LessonList
          langSlug={lang.slug}
          langName={lang.name}
          accent={lang.accent}
          accentSoft={lang.accentSoft}
          lessons={lang.lessons.map((lesson) => ({
            slug: lesson.slug,
            title: lesson.title,
            description: lesson.description,
            vocabCount: lesson.vocab.length,
            phraseCount: lesson.phrases.length,
          }))}
        />
      </section>

      <section className="block" aria-labelledby="script-title">
        <div className="two-col">
          <div>
            <h2 id="script-title" className="section-title">
              The {lang.name} writing system
            </h2>
            <p className="section-sub">
              <span lang={lang.locale} style={{ fontSize: "1.6rem", fontWeight: 700, color: lang.accent }}>
                {lang.scriptSample}
              </span>{" "}
              · {lang.scriptLabel}
            </p>
            <ul className="guide-list">
              {lang.writingSystem.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="section-title">Pronunciation guide</h2>
            <p className="section-sub">{lang.difficultyNote}</p>
            <ul className="guide-list">
              {lang.pronunciation.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="block" aria-labelledby="tips-title">
        <h2 id="tips-title">How to study {lang.name}</h2>
        <p className="section-sub">Advice that survives contact with reality.</p>
        <div className="grid-3">
          {lang.studyTips.map((tip, i) => (
            <article key={tip} className="card">
              <div className="step-num" aria-hidden="true">{i + 1}</div>
              <p>{tip}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="block" aria-labelledby="vocab-title">
        <h2 id="vocab-title">All {lang.name} vocabulary</h2>
        <p className="section-sub">
          Every word from the course in one place. Search by word, reading, or
          meaning, and tap the speaker to hear it.
        </p>
        <VocabExplorer items={allVocab} locale={lang.locale} langName={lang.name} />
      </section>
    </div>
  );
}
