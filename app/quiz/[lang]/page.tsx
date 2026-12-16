import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Quiz from "@/components/Quiz";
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
  const title = `${lang.name} Vocabulary Quiz — Test Your Beginner Words`;
  const description = `A free 10-question ${lang.name} vocabulary quiz drawn from the Lingora beginner course, with instant feedback and best-score tracking.`;
  return {
    title,
    description,
    alternates: { canonical: `/quiz/${lang.slug}` },
    openGraph: { title, description, url: `/quiz/${lang.slug}` },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function QuizPage({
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
          <Link href="/quiz">Quizzes</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{lang.name}</span>
        </nav>
        <h1>{lang.name} vocabulary quiz</h1>
        <p className="lede">
          Ten words from the beginner course, four choices each. Your best
          score is saved in your browser.
        </p>
      </div>
      <section className="block" aria-label={`${lang.name} quiz`}>
        <Quiz
          langSlug={lang.slug}
          langName={lang.name}
          locale={lang.locale}
          accent={lang.accent}
          vocab={vocab}
        />
        <p className="muted" style={{ textAlign: "center", marginTop: "2rem" }}>
          Missed a few? Review the{" "}
          <Link href={`/learn/${lang.slug}`}>{lang.name} lessons</Link> or
          drill the <Link href={`/flashcards/${lang.slug}`}>flashcards</Link>.
        </p>
      </section>
    </div>
  );
}
