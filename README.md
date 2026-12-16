# Lingora

Learn **Japanese, English, Mandarin Chinese, and Italian** online — free
beginner courses with structured lessons, pronunciation audio, flashcards,
quizzes, and travel phrasebooks. No account, no paywall, no tracking.

## What's inside

- **4 languages** — Japanese (ja-JP), English (en-US), Mandarin Chinese
  (zh-CN, simplified + pinyin), Italian (it-IT)
- **32 lessons** (8 per language): greetings, introductions, numbers & time,
  food & drink, travel & directions, shopping & money, daily routine,
  family & people
- **320 vocabulary items** — term, reading (romaji / pinyin / pronunciation
  respelling), meaning, and an example sentence with translation
- **160 useful phrases** with listen + copy buttons
- **Flashcards** per language: flip, shuffle, know / still-learning,
  persisted known-word count
- **Quizzes** per language: 10 multiple-choice questions generated from the
  course vocabulary, instant feedback, best score saved
- **Phrasebooks** per language, grouped by situation
- **Progress dashboard**: lessons completed, day streak, known words, quiz
  best scores — stored only in `localStorage`
- **Word of the day** on the home page (deterministic by date, server-rendered,
  refreshed hourly via ISR)
- Dark/light theme, mobile menu, keyboard-accessible controls, ARIA labels

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Plain CSS with custom properties — no Tailwind, no UI dependencies
- Server components by default; client components only where interactive
- SSG for every language/lesson/flashcard/quiz/phrasebook page
  (`generateStaticParams`), ISR (1h) for the home page
- SEO: per-page `generateMetadata`, canonical URLs, OpenGraph + Twitter
  cards, JSON-LD (WebSite, Course, LearningResource, ItemList, FAQPage),
  `sitemap.xml` (53 URLs), `robots.txt`, web app manifest

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # data-integrity + quiz-generation tests (node:test)
npm run typecheck  # tsc --noEmit
npm run build      # production build
npm start          # serve the production build
```

Requires Node >= 20.

## Deploying (Vercel)

1. Push this repo to GitHub and import it in Vercel (framework preset:
   Next.js — no extra config needed).
2. Set the environment variable **`NEXT_PUBLIC_SITE_URL`** to the production
   origin, e.g. `https://lingora.vercel.app` (no trailing slash). It drives
   `metadataBase`, canonical URLs, OpenGraph URLs, the sitemap, and
   robots.txt. Without it, the site falls back to
   `https://lingora.example.com`, which is wrong for production SEO.
3. Deploy. All pages are static/ISR, so it runs fine on the free tier.

There are no secrets and no API keys anywhere in this project.

## Content structure

All teaching content lives in typed data files — no CMS, no database:

```
lib/
  types.ts              Language / Lesson / VocabItem / Phrase types
  languages.ts          language metadata (script, pronunciation, tips) + totals
  lessons-japanese.ts   8 lessons x 10 vocab x 5 phrases
  lessons-english.ts
  lessons-mandarin.ts
  lessons-italian.ts
  quiz.ts               quiz generation (seeded, testable)
  progress.ts           localStorage progress + streak logic
  site.ts               site name / URL / description
```

### Adding a lesson

Append an object to the relevant `lib/lessons-*.ts` array:

```ts
{
  slug: "weather",               // URL-safe, unique within the language
  title: "Weather & Seasons",
  description: "One sentence for cards and search results.",
  goal: "By the end of this lesson you can ...",
  vocab: [ v(term, reading, meaning, example, exampleMeaning), /* 8-12 */ ],
  phrases: [ p(text, reading, meaning), /* 4-6 */ ],
  tip: { title: "...", body: "Grammar or culture point." },
}
```

Routes, sitemap entries, flashcards, quizzes, phrasebook sections, and
search pick it up automatically. Run `npm test` — it enforces unique slugs,
complete fields, and sane counts.

### Adding a language

Add a `lessons-<name>.ts` file, add the language entry (with its lessons)
to `LANGUAGES` in `lib/languages.ts`, extend the `LangSlug` union in
`lib/types.ts`, and add a nav link in `components/Header.tsx`. Everything
else is generated from the data.

## Honest limitations

- **Progress is local-only.** It lives in the browser's `localStorage` on
  one device. No sync, no account; clearing site data resets it.
- **Audio depends on device voices.** Pronunciation uses the Web Speech
  API (`speechSynthesis`). Voice availability/quality for ja-JP, zh-CN,
  it-IT, and en-US varies by OS/browser; some devices may fall back to a
  default voice or stay silent.
- **Beginner scope.** Content targets absolute beginners (roughly CEFR
  A1 / JLPT N5 / HSK 1 territory). It is a starting point, not a full
  curriculum.
- English meanings/glosses assume the learner can read basic English.
