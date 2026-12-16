"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { Icon } from "@/components/Icons";
import { buildQuiz, type QuizQuestion } from "@/lib/quiz";
import { updateProgress, useProgress } from "@/lib/progress";
import type { VocabItem } from "@/lib/types";

const QUESTION_COUNT = 10;
const LETTERS = ["A", "B", "C", "D"];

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
      <div
        className="quiz-wrap score-card card"
        style={{ "--card-accent": accent } as CSSProperties}
      >
        <div
          className="score-ring"
          style={{ "--pct": pct } as CSSProperties}
          role="img"
          aria-label={`Score ${pct}%`}
        >
          <span>
            <b>{pct}%</b>
          </span>
        </div>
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
        <div className="score-actions">
          <button type="button" className="btn" onClick={start}>
            <Icon name="restart" /> Play again
          </button>
          <Link href={`/flashcards/${langSlug}`} className="btn ghost">
            Drill flashcards
          </Link>
          <Link href={`/learn/${langSlug}`} className="btn ghost">
            Back to lessons
          </Link>
        </div>
      </div>
    );
  }

  const answered = selected !== null;
  const correct = answered && selected === question.answer;

  return (
    <div
      className="quiz-wrap"
      style={{ "--card-accent": accent } as CSSProperties}
    >
      <div className="quiz-top">
        <span className="quiz-count">
          Question {index + 1} of {questions.length}
        </span>
        {best !== undefined && (
          <span className="best-chip">Best score {best}%</span>
        )}
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={index + (answered ? 1 : 0)}
        aria-valuemin={0}
        aria-valuemax={questions.length}
        aria-label="Quiz progress"
      >
        <div
          className="progress-fill"
          style={{
            width: `${((index + (answered ? 1 : 0)) / questions.length) * 100}%`,
          }}
        />
      </div>

      <div className="quiz-term-card">
        <p className="quiz-q">What does this {langName} word mean?</p>
        <p className="quiz-term" lang={locale}>{question.term}</p>
        <p className="quiz-reading">{question.reading}</p>
      </div>

      <div className="quiz-options" role="group" aria-label="Answer choices">
        {question.options.map((option, i) => {
          const isAnswer = option === question.answer;
          const isPicked = option === selected;
          const cls = !answered
            ? ""
            : isAnswer
              ? " correct"
              : isPicked
                ? " wrong"
                : " dim";
          return (
            <button
              key={option}
              type="button"
              className={`quiz-option${cls}`}
              onClick={() => choose(option)}
              disabled={answered}
              aria-pressed={isPicked}
            >
              <span className="opt-letter" aria-hidden="true">
                {LETTERS[i]}
              </span>
              <span className="opt-text">{option}</span>
              {answered && isAnswer && <Icon name="check" />}
              {answered && isPicked && !isAnswer && <Icon name="x" />}
            </button>
          );
        })}
      </div>

      <div
        className={`quiz-feedback${answered ? (correct ? " good" : " bad") : ""}`}
        role="status"
        aria-live="polite"
      >
        {answered &&
          (correct ? (
            <>
              <Icon name="check" /> Correct.
            </>
          ) : (
            <>
              <Icon name="x" /> Not quite — the correct answer is “
              {question.answer}”.
            </>
          ))}
      </div>

      {answered && (
        <div className="quiz-next-row">
          <button type="button" className="btn" onClick={next}>
            {index + 1 >= questions.length ? "See results" : "Next question"}{" "}
            <Icon name="arrow-right" />
          </button>
        </div>
      )}
    </div>
  );
}
