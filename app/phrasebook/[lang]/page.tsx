import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import CopyButton from "@/components/CopyButton";
import ListenButton from "@/components/ListenButton";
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
  const count = lang.lessons.reduce((n, l) => n + l.phrases.length, 0);
  const title = `${lang.name} Phrasebook — ${count} Essential Travel Phrases`;
  const description = `${count} essential ${lang.name} phrases for travel and daily life — greetings, food, directions, shopping — with pronunciation, audio, and copy buttons.`;
  return {
    title,
    description,
    alternates: { canonical: `/phrasebook/${lang.slug}` },
    openGraph: { title, description, url: `/phrasebook/${lang.slug}` },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function PhrasebookPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: slug } = await params;
  const lang = getLanguage(slug);
  if (!lang) notFound();
  const count = lang.lessons.reduce((n, l) => n + l.phrases.length, 0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${lang.name} travel phrasebook`,
    url: `${SITE_URL}/phrasebook/${lang.slug}`,
    numberOfItems: count,
    itemListElement: lang.lessons
      .flatMap((lesson) => lesson.phrases)
      .slice(0, 20)
      .map((phrase, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: phrase.text,
        description: phrase.meaning,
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
          <Link href="/phrasebook">Phrasebooks</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{lang.name}</span>
        </nav>
        <div className="accent-bar" aria-hidden="true" style={{ marginTop: "1rem" }} />
        <h1>
          {lang.name} phrasebook{" "}
          <span lang={lang.locale} style={{ color: lang.accent }}>
            {lang.nativeName}
          </span>
        </h1>
        <p className="lede">
          {count} essential {lang.name} phrases grouped by situation. Tap the
          speaker to hear one, or copy it to show someone.
        </p>
      </div>

      {lang.lessons.map((lesson) => (
        <section
          key={lesson.slug}
          className="block"
          aria-labelledby={`phrases-${lesson.slug}`}
          style={{ paddingTop: "1.25rem", paddingBottom: "1.25rem" }}
        >
          <h2 id={`phrases-${lesson.slug}`} className="section-title">
            {lesson.title}
          </h2>
          <p className="section-sub">{lesson.description}</p>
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
          <p className="muted" style={{ marginTop: "0.9rem" }}>
            Learn the words behind these phrases in the{" "}
            <Link href={`/learn/${lang.slug}/${lesson.slug}`}>
              {lesson.title} lesson
            </Link>
            .
          </p>
        </section>
      ))}
    </div>
  );
}
