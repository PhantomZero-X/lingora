import type { VocabItem } from "./types";

export interface QuizQuestion {
  term: string;
  reading: string;
  /** The correct English meaning. */
  answer: string;
  /** Shuffled options, always including `answer`, all distinct. */
  options: string[];
}

/** Deterministic PRNG so a given seed always produces the same quiz (testable). */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(items: T[], rand: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Build a multiple-choice quiz from vocabulary: "What does X mean?"
 * Distractors are other meanings from the same pool, guaranteed distinct.
 */
export function buildQuiz(
  vocab: VocabItem[],
  count = 10,
  seed = Date.now(),
): QuizQuestion[] {
  const rand = mulberry32(seed);
  // Dedupe by meaning so options can never collide.
  const seen = new Set<string>();
  const pool = vocab.filter((item) => {
    const key = item.meaning.trim().toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  const picked = shuffle(pool, rand).slice(0, Math.min(count, pool.length));
  return picked.map((item) => {
    const distractors = shuffle(
      pool.filter((other) => other.meaning !== item.meaning),
      rand,
    )
      .slice(0, 3)
      .map((other) => other.meaning);
    return {
      term: item.term,
      reading: item.reading,
      answer: item.meaning,
      options: shuffle([item.meaning, ...distractors], rand),
    };
  });
}
