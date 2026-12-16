export type LangSlug = "japanese" | "english" | "mandarin" | "italian";

export interface VocabItem {
  /** Word in the target language / script. */
  term: string;
  /** Romanization, pinyin, IPA-ish respelling, or pronunciation hint. */
  reading: string;
  /** English meaning. */
  meaning: string;
  /** Example sentence in the target language. */
  example: string;
  /** English translation of the example. */
  exampleMeaning: string;
}

export interface Phrase {
  text: string;
  reading: string;
  meaning: string;
}

export interface Lesson {
  slug: string;
  title: string;
  description: string;
  goal: string;
  vocab: VocabItem[];
  phrases: Phrase[];
  tip: { title: string; body: string };
}

export interface Language {
  slug: LangSlug;
  name: string;
  nativeName: string;
  /** BCP-47 tag for speech synthesis and lang attributes. */
  locale: string;
  /** Short script sample used as a visual identity (no flag emoji). */
  scriptSample: string;
  scriptLabel: string;
  accent: string;
  accentSoft: string;
  tagline: string;
  overview: string;
  speakers: string;
  difficulty: string;
  difficultyNote: string;
  writingSystem: string[];
  pronunciation: string[];
  studyTips: string[];
  lessons: Lesson[];
}
