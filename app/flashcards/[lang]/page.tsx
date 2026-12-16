import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Flashcards from "@/components/Flashcards";
import { LANGUAGES, getLanguage } from "@/lib/languages";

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
  const count = lang.lessons.reduce((n, l) => n + l.vocab.length, 0);
  const title = `${lang.name} Flashcards — ${count} Beginner Words`;
  const description = `Drill ${count} beginner ${lang.name} words with free flashcards: pronunciation, example sentences, shuffle, and known-word tracking.`;
  return {
    title,
    description,
    alternates: { canonical: `/flashcards/${lang.slug}` },
    openGraph: { title, description, url: `/flashcards/${lang.slug}` },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function FlashcardsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: slug } = await params;
  const lang = getLanguage(slug);
  if (!lang) notFound();
  const vocab = lang.lessons.flatMap((lesson) => lesson.vocab);

  return (
    <div className="container">
      <div className="page-head">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/flashcards">Flashcards</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{lang.name}</span>
        </nav>
        <h1>{lang.name} flashcards</h1>
        <p className="lede">
          The full {vocab.length}-word beginner deck, shuffled. Say the
          meaning out loud before you flip — that effort is where the memory
          forms.
        </p>
      </div>
      <section className="block" aria-label={`${lang.name} flashcard deck`}>
        <Flashcards
          langSlug={lang.slug}
          langName={lang.name}
          locale={lang.locale}
          accent={lang.accent}
          vocab={vocab}
        />
        <p className="muted" style={{ textAlign: "center", marginTop: "2rem" }}>
          New to {lang.name}? Start with the{" "}
          <Link href={`/learn/${lang.slug}`}>{lang.name} lessons</Link>, then
          come back and drill.
        </p>
      </section>
    </div>
  );
}
