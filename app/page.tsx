import Link from "next/link";
import type { Metadata } from "next";
import LanguageCards from "@/components/LanguageCards";
import ListenButton from "@/components/ListenButton";
import {
  LANGUAGES,
  TOTAL_LESSONS,
  TOTAL_PHRASES,
  TOTAL_VOCAB,
} from "@/lib/languages";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/site";

// Re-render hourly so the word of the day rolls over without a redeploy.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Learn Japanese, English, Mandarin & Italian Online — Free Lessons",
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Learn Japanese, English, Mandarin & Italian Online — Free Lessons",
    description: SITE_DESCRIPTION,
    url: "/",
  },
};

const FAQS = [
  {
    q: "Is Lingora really free?",
    a: "Yes. Every lesson, flashcard deck, quiz, and phrasebook on Lingora is free, with no account and no paywall. Your progress is stored in your own browser.",
  },
  {
    q: "Which language should I start with?",
    a: "Pick the one you will actually use. Italian is the fastest win for English speakers, English opens the most doors worldwide, and Japanese and Mandarin reward patience with access to huge cultures and media. Each language page explains the difficulty honestly before you commit.",
  },
  {
    q: "Do I need to learn a new alphabet first?",
    a: "No. Every Japanese and Mandarin word includes romaji or pinyin, and every English and Italian word includes a pronunciation guide, so you can speak from lesson one and learn the script alongside.",
  },
  {
    q: "How does the pronunciation audio work?",
    a: "Lingora uses your device's built-in text-to-speech voices, so audio quality and availability depend on your phone or computer. Most modern devices include Japanese, English, Mandarin, and Italian voices.",
  },
  {
    q: "Where is my progress saved?",
    a: "Only in your browser's local storage on this device. There is no account and nothing is sent to a server, which also means progress does not sync between devices and clearing site data resets it.",
  },
  {
    q: "How long are the courses?",
    a: `Each language has ${TOTAL_LESSONS / LANGUAGES.length} structured beginner lessons covering greetings, introductions, numbers, food, travel, shopping, daily routine, and family — ${TOTAL_VOCAB} vocabulary words and ${TOTAL_PHRASES} phrases across all four languages, plus flashcards and quizzes for review.`,
  },
];

function wordOfTheDay() {
  const flat = LANGUAGES.flatMap((lang) =>
    lang.lessons.flatMap((lesson) =>
      lesson.vocab.map((item) => ({ lang, lesson, item })),
    ),
  );
  const now = new Date();
  const dayKey = `${now.getUTCFullYear()}-${now.getUTCMonth()}-${now.getUTCDate()}`;
  let hash = 0;
  for (const ch of dayKey) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return flat[hash % flat.length];
}

export default function HomePage() {
  const wotd = wordOfTheDay();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "Lingora",
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        inLanguage: "en",
      },
      {
        "@type": "ItemList",
        name: "Language courses on Lingora",
        itemListElement: LANGUAGES.map((lang, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Course",
            name: `Learn ${lang.name} Online`,
            description: lang.overview,
            url: `${SITE_URL}/learn/${lang.slug}`,
            provider: { "@type": "Organization", name: "Lingora" },
            inLanguage: lang.locale,
            isAccessibleForFree: true,
          },
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };

  return (
    <div className="container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="hero">
        <h1>
          Learn a language, <span className="grad">one honest lesson</span> at
          a time.
        </h1>
        <p className="lede">
          Japanese, English, Mandarin Chinese, and Italian — structured
          beginner courses with real vocabulary, example sentences, listening
          practice, flashcards, and quizzes. Free, no account, no fluff.
        </p>
        <div className="hero-actions">
          <Link href="#languages" className="btn">
            Choose your language
          </Link>
          <Link href="/phrasebook" className="btn ghost">
            Travel phrasebooks
          </Link>
        </div>
      </section>

      <section className="block" id="languages" aria-labelledby="languages-title">
        <h2 id="languages-title">Four languages, zero paywall</h2>
        <p className="section-sub">
          Each course has {TOTAL_LESSONS / LANGUAGES.length} lessons and{" "}
          {TOTAL_VOCAB / LANGUAGES.length} core words with pronunciation,
          examples, and phrases you will actually say.
        </p>
        <LanguageCards />
      </section>

      <section className="block" aria-labelledby="wotd-title">
        <div className="wotd">
          <div>
            <p className="eyebrow" id="wotd-title">
              Word of the day · {wotd.lang.name}
            </p>
            <p className="term" lang={wotd.lang.locale}>
              {wotd.item.term}
            </p>
            <p className="reading">{wotd.item.reading}</p>
            <p className="meaning">{wotd.item.meaning}</p>
            <p className="example">
              <span lang={wotd.lang.locale}>{wotd.item.example}</span>
              <br />
              {wotd.item.exampleMeaning}
            </p>
            <p style={{ marginTop: "1rem" }}>
              <Link
                href={`/learn/${wotd.lang.slug}/${wotd.lesson.slug}`}
                className="btn ghost small"
              >
                From the lesson: {wotd.lesson.title}
              </Link>
            </p>
          </div>
          <ListenButton
            text={wotd.item.term}
            locale={wotd.lang.locale}
            label={`Listen to the word of the day: ${wotd.item.term}`}
          />
        </div>
      </section>

      <section className="block" aria-labelledby="how-title">
        <h2 id="how-title">How Lingora works</h2>
        <p className="section-sub">
          A simple loop that actually sticks: learn, listen, review, test.
        </p>
        <div className="grid-3">
          <article className="card">
            <div className="step-num" aria-hidden="true">1</div>
            <h3>Learn the lesson</h3>
            <p>
              Ten core words and five ready-to-use phrases per lesson, each
              with pronunciation, an example sentence, and one grammar or
              culture tip that prevents the classic beginner mistake.
            </p>
          </article>
          <article className="card">
            <div className="step-num" aria-hidden="true">2</div>
            <h3>Listen and repeat</h3>
            <p>
              Every word and phrase has a listen button using your
              device&apos;s native voices. Say it out loud right after — your
              mouth learns faster than your eyes.
            </p>
          </article>
          <article className="card">
            <div className="step-num" aria-hidden="true">3</div>
            <h3>Review and test</h3>
            <p>
              Flip flashcards until the words feel easy, then take the quiz.
              Lingora tracks completed lessons, known words, best scores, and
              your daily streak — privately, in your browser.
            </p>
          </article>
        </div>
      </section>

      <section className="block" aria-labelledby="features-title">
        <h2 id="features-title">Built for real study sessions</h2>
        <p className="section-sub">
          No gamified guilt trips. Just the tools that move you forward.
        </p>
        <div className="grid-3">
          <article className="card">
            <h3>Script guides</h3>
            <p>
              Hiragana, katakana, kanji, hanzi, tones, and Italian spelling
              rules explained plainly on every language page, with romaji and
              pinyin support while you learn.
            </p>
          </article>
          <article className="card">
            <h3>Searchable vocabulary</h3>
            <p>
              All {TOTAL_VOCAB} words across the four courses are searchable
              by word, reading, or meaning — find that one phrase from three
              lessons ago in seconds.
            </p>
          </article>
          <article className="card">
            <h3>Travel phrasebooks</h3>
            <p>
              {TOTAL_PHRASES} essential phrases grouped by situation —
              greetings, food, directions, shopping — with listen and copy
              buttons for the road.
            </p>
          </article>
          <article className="card">
            <h3>Flashcards that remember</h3>
            <p>
              Shuffle the full deck, mark what you know, and watch your known
              count climb. Progress persists between visits.
            </p>
          </article>
          <article className="card">
            <h3>Honest difficulty notes</h3>
            <p>
              Every language page tells you upfront what is hard, what is
              easy, and how to study it — no &quot;fluent in 30 days&quot;
              nonsense.
            </p>
          </article>
          <article className="card">
            <h3>Private by design</h3>
            <p>
              No accounts, no tracking, no data leaving your device. Your
              streak and scores live in your browser and nowhere else.
            </p>
          </article>
        </div>
      </section>

      <section className="block faq" aria-labelledby="faq-title">
        <h2 id="faq-title">Frequently asked questions</h2>
        <p className="section-sub">The stuff people ask before starting.</p>
        {FAQS.map((faq) => (
          <details key={faq.q}>
            <summary>{faq.q}</summary>
            <p>{faq.a}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
