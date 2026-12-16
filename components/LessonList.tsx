"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { Icon } from "@/components/Icons";
import { useProgress } from "@/lib/progress";

export interface LessonSummary {
  slug: string;
  title: string;
  description: string;
  vocabCount: number;
  phraseCount: number;
}

export default function LessonList({
  langSlug,
  langName,
  accent,
  accentSoft,
  lessons,
}: {
  langSlug: string;
  langName: string;
  accent: string;
  accentSoft: string;
  lessons: LessonSummary[];
}) {
  const progress = useProgress();
  const completed = new Set(progress?.completed ?? []);
  const doneCount = lessons.filter((l) =>
    completed.has(`${langSlug}/${l.slug}`),
  ).length;
  const nextIndex = progress
    ? lessons.findIndex((l) => !completed.has(`${langSlug}/${l.slug}`))
    : -1;

  return (
    <div
      style={
        { "--card-accent": accent, "--card-soft": accentSoft } as CSSProperties
      }
    >
      {progress && (
        <div className="progress-summary">
          <p role="status">
            {doneCount} of {lessons.length} {langName} lessons completed
            {doneCount === lessons.length ? " — course finished, nice work." : "."}
          </p>
          <div
            className="progress-track"
            role="progressbar"
            aria-valuenow={doneCount}
            aria-valuemin={0}
            aria-valuemax={lessons.length}
            aria-label={`${langName} course progress`}
          >
            <div
              className="progress-fill"
              style={{ width: `${(doneCount / lessons.length) * 100}%` }}
            />
          </div>
        </div>
      )}
      <div className="lesson-list">
        {lessons.map((lesson, i) => {
          const done = completed.has(`${langSlug}/${lesson.slug}`);
          const isNext = i === nextIndex;
          return (
            <Link
              key={lesson.slug}
              href={`/learn/${langSlug}/${lesson.slug}`}
              className={`lesson-row${done ? " done" : ""}${isNext ? " next" : ""}`}
            >
              <span className="lesson-num" aria-hidden="true">
                {done ? <Icon name="check" /> : i + 1}
              </span>
              <span className="lesson-body">
                <h3>{lesson.title}</h3>
                <p>{lesson.description}</p>
                <p className="lesson-meta">
                  {lesson.vocabCount} words · {lesson.phraseCount} phrases
                </p>
              </span>
              {done ? (
                <span className="done-badge">
                  <Icon name="check" /> Completed
                </span>
              ) : isNext ? (
                <span className="next-badge">Up next</span>
              ) : (
                <Icon name="arrow-right" className="row-arrow" />
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
