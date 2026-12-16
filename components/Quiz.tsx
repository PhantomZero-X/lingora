"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { buildQuiz, type QuizQuestion } from "@/lib/quiz";
import { updateProgress, useProgress } from "@/lib/progress";
import type { VocabItem } from "@/lib/types";

const QUESTION_COUNT = 10;

export default function Quiz({
  langSlug,
  langName,
  locale,
  accent,
  vocab,
}: {
  langSlug: string;
  langName: string;
  locale: string;
  accent: string;
  vocab: VocabItem[];
}) {
  const progress = useProgress();
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const start = () => {
    setQuestions(buildQuiz(vocab, QUESTION_COUNT, Date.now()));
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  // Generate on the client so every visit gets a fresh set.
  useEffect(start, [vocab]);

  const best = progress?.quizBest[langSlug];
  const question = questions[index];

  const choose = (option: string) => {
    if (selected !== null || !question) return;
    setSelected(option);
    if (option === question.answer) setScore((s) => s + 1);
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      const pct = Math.round((score / questions.length) * 100);
      updateProgress((p) => ({
        ...p,
        quizBest: {
          ...p.quizBest,
          [langSlug]: Math.max(p.quizBest[langSlug] ?? 0, pct),
        },
      }));
      setFinished(true);
    } else {
      setIndex(index + 1);
      setSelected(null);
    }
  };

  if (questions.length === 0) {
    return <p className="empty-note">Preparing your {langName} quiz…</p>;
  }

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="quiz-wrap card" style={{ textAlign: "center" }}>
        <p className="score-big">
          {score}/{questions.length}
        </p>
        <p className="muted">
          You scored {pct}% on the {langName} quiz.
          {best !== undefined && ` Your best score is ${Math.max(best, pct)}%.`}
        </p>
        <p>
          {pct === 100
            ? "Perfect run. Move on to the next lesson."
            : pct >= 70
              ? "Solid. A quick flashcard round will lock in the rest."
              : "Good start — review the lessons, then try again."}
        </p>
        <button type="button" className="btn" onClick={start}>
          Play again
        </button>
      </div>
    );
  }

  return (
    <div
      className="quiz-wrap"
      style={{ "--card-accent": accent } as CSSProperties}
    >
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={index}
        aria-valuemin={0}
        aria-valuemax={questions.length}
        aria-label="Quiz progress"
      >
        <div
          className="progress-fill"
          style={{ width: `${(index / questions.length) * 100}%` }}
        />
      </div>
      <p className="quiz-q">
        Question {index + 1} of {questions.length}
        {best !== undefined && ` · best score ${best}%`} · What does this{" "}
        {langName} word mean?
      </p>
      <p className="quiz-term" lang={locale}>{question.term}</p>
      <p className="quiz-reading">{question.reading}</p>

      <div className="quiz-options" role="group" aria-label="Answer choices">
        {question.options.map((option) => {
          const isAnswer = option === question.answer;
          const isPicked = option === selected;
          const cls =
            selected === null
              ? ""
              : isAnswer
                ? " correct"
                : isPicked
                  ? " wrong"
                  : "";
          return (
            <button
              key={option}
              type="button"
              className={`quiz-option${cls}`}
              onClick={() => choose(option)}
              disabled={selected !== null}
              aria-pressed={isPicked}
            >
              {option}
              {selected !== null && isAnswer ? " ✓" : ""}
              {selected !== null && isPicked && !isAnswer ? " ✗" : ""}
            </button>
          );
        })}
      </div>

      <p
        className={`quiz-feedback${
          selected === null ? "" : selected === question.answer ? " good" : " bad"
        }`}
        role="status"
        aria-live="polite"
      >
        {selected === null
          ? ""
          : selected === question.answer
            ? "Correct."
            : `Not quite — the correct answer is “${question.answer}”.`}
      </p>

      {selected !== null && (
        <button type="button" className="btn" onClick={next}>
          {index + 1 >= questions.length ? "See results" : "Next question"}
        </button>
      )}
    </div>
  );
}
