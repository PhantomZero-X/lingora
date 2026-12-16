import { test } from "node:test";
import assert from "node:assert/strict";
import { japaneseLessons } from "../lib/lessons-japanese.ts";
import { englishLessons } from "../lib/lessons-english.ts";
import { mandarinLessons } from "../lib/lessons-mandarin.ts";
import { italianLessons } from "../lib/lessons-italian.ts";
import { buildQuiz } from "../lib/quiz.ts";

const COURSES = {
  japanese: japaneseLessons,
  english: englishLessons,
  mandarin: mandarinLessons,
  italian: italianLessons,
};

test("exactly 4 languages, each with at least 6 lessons", () => {
  assert.equal(Object.keys(COURSES).length, 4);
  for (const [name, lessons] of Object.entries(COURSES)) {
    assert.ok(lessons.length >= 6, `${name} has ${lessons.length} lessons`);
  }
});

test("lesson slugs are unique per language and URL-safe", () => {
  for (const [name, lessons] of Object.entries(COURSES)) {
    const slugs = lessons.map((l) => l.slug);
    assert.equal(new Set(slugs).size, slugs.length, `${name} duplicate slug`);
    for (const slug of slugs) assert.match(slug, /^[a-z0-9-]+$/);
  }
});

test("every lesson has complete, non-empty content", () => {
  for (const [name, lessons] of Object.entries(COURSES)) {
    for (const lesson of lessons) {
      const where = `${name}/${lesson.slug}`;
      assert.ok(lesson.title.trim(), `${where} title`);
      assert.ok(lesson.description.trim(), `${where} description`);
      assert.ok(lesson.goal.trim(), `${where} goal`);
      assert.ok(lesson.tip.title.trim() && lesson.tip.body.trim(), `${where} tip`);
      assert.ok(
        lesson.vocab.length >= 8 && lesson.vocab.length <= 12,
        `${where} vocab count ${lesson.vocab.length}`,
      );
      assert.ok(
        lesson.phrases.length >= 4 && lesson.phrases.length <= 6,
        `${where} phrase count ${lesson.phrases.length}`,
      );
      for (const item of lesson.vocab) {
        for (const field of ["term", "reading", "meaning", "example", "exampleMeaning"]) {
          assert.ok(item[field]?.trim(), `${where} vocab ${item.term} missing ${field}`);
        }
      }
      for (const phrase of lesson.phrases) {
        for (const field of ["text", "reading", "meaning"]) {
          assert.ok(phrase[field]?.trim(), `${where} phrase missing ${field}`);
        }
      }
    }
  }
});

test("vocab terms are unique within each language", () => {
  for (const [name, lessons] of Object.entries(COURSES)) {
    const terms = lessons.flatMap((l) => l.vocab.map((v) => v.term));
    assert.equal(new Set(terms).size, terms.length, `${name} duplicate vocab term`);
  }
});

test("total vocabulary is substantial (200+ items)", () => {
  const total = Object.values(COURSES).reduce(
    (n, lessons) => n + lessons.reduce((m, l) => m + l.vocab.length, 0),
    0,
  );
  assert.ok(total >= 200, `only ${total} vocab items`);
});

test("quiz generation: valid distinct options including the answer", () => {
  for (const [name, lessons] of Object.entries(COURSES)) {
    const vocab = lessons.flatMap((l) => l.vocab);
    for (const seed of [1, 42, 20261216]) {
      const quiz = buildQuiz(vocab, 10, seed);
      assert.equal(quiz.length, 10, `${name} quiz length`);
      const terms = quiz.map((q) => q.term);
      assert.equal(new Set(terms).size, terms.length, `${name} repeated question`);
      for (const q of quiz) {
        assert.equal(q.options.length, 4, `${name} option count`);
        assert.equal(
          new Set(q.options).size,
          4,
          `${name} duplicate options for ${q.term}`,
        );
        assert.ok(q.options.includes(q.answer), `${name} answer missing for ${q.term}`);
        const source = vocab.find((v) => v.term === q.term);
        assert.equal(q.answer, source.meaning, `${name} wrong answer for ${q.term}`);
      }
    }
  }
});

test("quiz generation is deterministic for a fixed seed", () => {
  const vocab = japaneseLessons.flatMap((l) => l.vocab);
  assert.deepEqual(buildQuiz(vocab, 10, 7), buildQuiz(vocab, 10, 7));
});
