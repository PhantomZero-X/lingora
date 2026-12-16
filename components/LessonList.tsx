"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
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

  return (
    <div
      style={
        { "--card-accent": accent, "--card-soft": accentSoft } as CSSProperties
      }
    >
      {progress && (
        <>
          <p className="muted" role="status">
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
        </>
      )}
      <div className="lesson-list">
        {lessons.map((lesson, i) => {
          const done = completed.has(`${langSlug}/${lesson.slug}`);
          return (
            <Link
              key={lesson.slug}
              href={`/learn/${langSlug}/${lesson.slug}`}
              className="lesson-row"
            >
              <span className="lesson-num" aria-hidden="true">{i + 1}</span>
              <span>
                <h3>{lesson.title}</h3>
                <p>{lesson.description}</p>
                <p>
                  {lesson.vocabCount} words · {lesson.phraseCount} phrases
                </p>
              </span>
              {done && <span className="done-badge">Completed</span>}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
