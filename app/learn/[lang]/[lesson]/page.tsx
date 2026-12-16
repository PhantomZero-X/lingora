import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import CopyButton from "@/components/CopyButton";
import { Icon } from "@/components/Icons";
import ListenButton from "@/components/ListenButton";
import MarkComplete from "@/components/MarkComplete";
import { LANGUAGES, getLanguage } from "@/lib/languages";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return LANGUAGES.flatMap((lang) =>
    lang.lessons.map((lesson) => ({ lang: lang.slug, lesson: lesson.slug })),
  );
}

function resolve(slug: string, lessonSlug: string) {
  const lang = getLanguage(slug);
  if (!lang) return undefined;
  const index = lang.lessons.findIndex((l) => l.slug === lessonSlug);
  if (index === -1) return undefined;
  return { lang, lesson: lang.lessons[index], index };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; lesson: string }>;
}): Promise<Metadata> {
  const { lang: slug, lesson: lessonSlug } = await params;
  const found = resolve(slug, lessonSlug);
  if (!found) return {};
  const { lang, lesson } = found;
  const title = `${lesson.title} in ${lang.name} — Vocabulary & Phrases`;
  const description = `${lesson.description} Learn ${lesson.vocab.length} ${lang.name} words (${lesson.vocab.slice(0, 3).map((v) => v.term).join(", ")}…) with pronunciation, example sentences, and ${lesson.phrases.length} useful phrases.`;
  return {
    title,
    description,
    alternates: { canonical: `/learn/${lang.slug}/${lesson.slug}` },
    openGraph: {
      title,
      description,
      url: `/learn/${lang.slug}/${lesson.slug}`,
      type: "article",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ lang: string; lesson: string }>;
}) {
  const { lang: slug, lesson: lessonSlug } = await params;
  const found = resolve(slug, lessonSlug);
  if (!found) notFound();
  const { lang, lesson, index } = found;
  const prev = lang.lessons[index - 1];
  const next = lang.lessons[index + 1];
  const accentVars = {
    "--card-accent": lang.accent,
    "--card-soft": lang.accentSoft,
  } as CSSProperties;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: `${lesson.title} in ${lang.name}`,
    description: lesson.description,
    url: `${SITE_URL}/learn/${lang.slug}/${lesson.slug}`,
    inLanguage: lang.locale,
    learningResourceType: "Lesson",
    educationalLevel: "Beginner",
    isAccessibleForFree: true,
    teaches: lesson.goal,
    provider: { "@type": "Organization", name: "Lingora" },
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="page-hero" style={accentVars}>
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href={`/learn/${lang.slug}`}>Learn {lang.name}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{lesson.title}</span>
          </nav>
          <p>
            <span className="chip accent">
              Lesson {index + 1} of {lang.lessons.length}
            </span>
          </p>
          <h1>
            {lesson.title} in {lang.name}
          </h1>
          <p className="lede">{lesson.description}</p>
          <div className="meta-chips">
            <span className="chip">{lesson.vocab.length} words</span>
            <span className="chip">{lesson.phrases.length} phrases</span>
            <span className="chip" lang={lang.locale}>
              {lang.nativeName}
            </span>
          </div>
          <div className="seg-bar" aria-hidden="true">
            {lang.lessons.map((l, i) => (
              <span key={l.slug} className={i <= index ? "seg on" : "seg"} />
            ))}
          </div>
        </div>
        <span className="ph-watermark" aria-hidden="true" lang={lang.locale}>
          {lang.scriptSample}
        </span>
      </div>

      <div className="container" style={accentVars}>
        <div className="goal-card">
          <span className="icon-tile">
            <Icon name="target" />
          </span>
          <div>
            <h2>Lesson goal</h2>
            <p>{lesson.goal}</p>
          </div>
        </div>

        <section className="block" aria-labelledby="vocab-title">
          <div className="section-head">
            <p className="eyebrow">Vocabulary</p>
            <h2 id="vocab-title" className="section-title">
              Words to know
            </h2>
            <p className="section-sub">
              Tap the speaker to hear each word, then say it out loud before
              moving on.
            </p>
          </div>
          <div className="vocab-grid">
            {lesson.vocab.map((item) => (
              <article key={item.term} className="vocab-card">
                <div className="term-row">
                  <div>
                    <h3 className="term" lang={lang.locale}>{item.term}</h3>
                    <p className="reading">{item.reading}</p>
                  </div>
                  <ListenButton text={item.term} locale={lang.locale} />
                </div>
                <p className="meaning">{item.meaning}</p>
                <div className="example">
                  <p lang={lang.locale}>{item.example}</p>
                  <p className="translation">{item.exampleMeaning}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="block" aria-labelledby="phrases-title">
          <div className="section-head">
            <p className="eyebrow">Phrases</p>
            <h2 id="phrases-title" className="section-title">
              Useful phrases
            </h2>
            <p className="section-sub">
              Whole sentences you can use today. Listen, repeat, copy.
            </p>
          </div>
          <div className="phrase-list">
            {lesson.phrases.map((phrase) => (
              <div key={phrase.text} className="phrase-row">
                <div>
                  <p className="text" lang={lang.locale}>{phrase.text}</p>
                  <p className="reading">{phrase.reading}</p>
                  <p className="meaning">{phrase.meaning}</p>
                </div>
                <div className="phrase-actions">
                  <ListenButton text={phrase.text} locale={lang.locale} />
                  <CopyButton text={phrase.text} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="block" aria-labelledby="tip-title">
          <div className="tip">
            <span className="icon-tile">
              <Icon name="spark" />
            </span>
            <div>
              <h2 id="tip-title">{lesson.tip.title}</h2>
              <p>{lesson.tip.body}</p>
            </div>
          </div>
          <div className="lesson-actions">
            <MarkComplete langSlug={lang.slug} lessonSlug={lesson.slug} />
            <Link href={`/flashcards/${lang.slug}`} className="btn ghost">
              <Icon name="cards" />
              Review with flashcards
            </Link>
            <Link href={`/quiz/${lang.slug}`} className="btn ghost">
              <Icon name="target" />
              Test yourself
            </Link>
          </div>
        </section>

        <nav className="lesson-nav" aria-label="Lesson navigation">
          {prev ? (
            <Link href={`/learn/${lang.slug}/${prev.slug}`} className="ln-card">
              <span className="ln-label">
                <Icon name="arrow-left" />
                Previous lesson
              </span>
              <span className="ln-title">{prev.title}</span>
            </Link>
          ) : (
            <Link href={`/learn/${lang.slug}`} className="ln-card">
              <span className="ln-label">
                <Icon name="arrow-left" />
                Previous lesson
              </span>
              <span className="ln-title">All {lang.name} lessons</span>
            </Link>
          )}
          {next ? (
            <Link href={`/learn/${lang.slug}/${next.slug}`} className="ln-card next">
              <span className="ln-label">
                Next lesson
                <Icon name="arrow-right" />
              </span>
              <span className="ln-title">{next.title}</span>
            </Link>
          ) : (
            <Link href={`/quiz/${lang.slug}`} className="ln-card next">
              <span className="ln-label">
                Next lesson
                <Icon name="arrow-right" />
              </span>
              <span className="ln-title">Course done — take the quiz</span>
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}
