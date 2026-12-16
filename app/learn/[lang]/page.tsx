import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Icon } from "@/components/Icons";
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
  const accentVars = {
    "--card-accent": lang.accent,
    "--card-soft": lang.accentSoft,
  } as CSSProperties;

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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="page-hero" style={accentVars}>
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Learn {lang.name}</span>
          </nav>
          <h1>
            Learn {lang.name} online{" "}
            <span className="ph-native" lang={lang.locale}>
              {lang.nativeName}
            </span>
          </h1>
          <p className="lede">{lang.overview}</p>
          <div className="meta-chips">
            <span className="chip accent">{lang.lessons.length} lessons</span>
            <span className="chip">{vocabCount} words</span>
            <span className="chip">{phraseCount} phrases</span>
            <span className="chip">{lang.speakers}</span>
            <span className="chip">{lang.difficulty}</span>
          </div>
        </div>
        <span className="ph-watermark" aria-hidden="true" lang={lang.locale}>
          {lang.scriptSample}
        </span>
      </div>

      <div className="container" style={accentVars}>
        <nav className="quick-actions" aria-label={`Ways to study ${lang.name}`}>
          <Link
            href={`/learn/${lang.slug}/${lang.lessons[0].slug}`}
            className="qa-card primary"
          >
            <span className="qa-icon">
              <Icon name="book" />
            </span>
            <span className="qa-title">Start lesson 1</span>
            <span className="qa-sub">
              {lang.lessons[0].title} — begin the course
            </span>
          </Link>
          <Link href={`/flashcards/${lang.slug}`} className="qa-card">
            <span className="qa-icon">
              <Icon name="cards" />
            </span>
            <span className="qa-title">Flashcards</span>
            <span className="qa-sub">Drill all {vocabCount} words</span>
          </Link>
          <Link href={`/quiz/${lang.slug}`} className="qa-card">
            <span className="qa-icon">
              <Icon name="target" />
            </span>
            <span className="qa-title">Quiz</span>
            <span className="qa-sub">Ten questions, instant feedback</span>
          </Link>
          <Link href={`/phrasebook/${lang.slug}`} className="qa-card">
            <span className="qa-icon">
              <Icon name="chat" />
            </span>
            <span className="qa-title">Phrasebook</span>
            <span className="qa-sub">{phraseCount} phrases for real life</span>
          </Link>
        </nav>

        <section className="block" aria-labelledby="lessons-title">
          <div className="section-head">
            <p className="eyebrow">Course path</p>
            <h2 id="lessons-title" className="section-title">
              {lang.name} lessons
            </h2>
            <p className="section-sub">
              Work through them in order — each lesson builds on the last. Mark
              lessons complete to track your progress.
            </p>
          </div>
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
          <div className="section-head">
            <p className="eyebrow">Guides</p>
            <h2 className="section-title">Writing &amp; pronunciation</h2>
            <p className="section-sub">
              How {lang.name} looks on the page and sounds out loud.
            </p>
          </div>
          <div className="two-col">
            <article className="guide-card">
              <span className="icon-tile">
                <Icon name="pen" />
              </span>
              <h3 id="script-title">The {lang.name} writing system</h3>
              <p className="script-sample-big" lang={lang.locale}>
                {lang.scriptSample}
              </p>
              <p className="section-sub">{lang.scriptLabel}</p>
              <ul className="guide-list">
                {lang.writingSystem.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </article>
            <article className="guide-card">
              <span className="icon-tile">
                <Icon name="headphones" />
              </span>
              <h3>Pronunciation guide</h3>
              <p className="section-sub">{lang.difficultyNote}</p>
              <ul className="guide-list">
                {lang.pronunciation.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="block" aria-labelledby="tips-title">
          <div className="section-head">
            <p className="eyebrow">Study tips</p>
            <h2 id="tips-title" className="section-title">
              How to study {lang.name}
            </h2>
            <p className="section-sub">Advice that survives contact with reality.</p>
          </div>
          <div className="grid-3">
            {lang.studyTips.map((tip, i) => (
              <article key={tip} className="card tip-card">
                <div className="step-num" aria-hidden="true">{i + 1}</div>
                <p>{tip}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="block" aria-labelledby="vocab-title">
          <div className="section-head">
            <p className="eyebrow">Vocabulary explorer</p>
            <h2 id="vocab-title" className="section-title">
              All {lang.name} vocabulary
            </h2>
            <p className="section-sub">
              Every word from the course in one place. Search by word, reading, or
              meaning, and tap the speaker to hear it.
            </p>
          </div>
          <VocabExplorer items={allVocab} locale={lang.locale} langName={lang.name} />
        </section>
      </div>
    </>
  );
}
