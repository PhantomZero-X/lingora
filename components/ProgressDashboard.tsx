"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { currentStreak, useProgress } from "@/lib/progress";

export interface LangProgressInfo {
  slug: string;
  name: string;
  accent: string;
  accentSoft: string;
  lessonSlugs: string[];
  vocabCount: number;
}

export default function ProgressDashboard({
  languages,
  totalLessons,
}: {
  languages: LangProgressInfo[];
  totalLessons: number;
}) {
  const progress = useProgress();

  if (progress === null) {
    return <p className="empty-note">Loading your progress…</p>;
  }

  const completed = new Set(progress.completed);
  const streak = currentStreak(progress.activeDays);
  const totalKnown = languages.reduce(
    (n, l) => n + (progress.known[l.slug]?.length ?? 0),
    0,
  );
  const started =
    completed.size > 0 || totalKnown > 0 || Object.keys(progress.quizBest).length > 0;

  return (
    <div>
      <div className="stat-grid">
        <div className="stat-card">
          <p className="value">
            {completed.size}/{totalLessons}
          </p>
          <p className="label">Lessons completed</p>
        </div>
        <div className="stat-card">
          <p className="value">{streak}</p>
          <p className="label">
            Day streak{progress.activeDays.length > 0 &&
              ` · ${progress.activeDays.length} active day${progress.activeDays.length === 1 ? "" : "s"} total`}
          </p>
        </div>
        <div className="stat-card">
          <p className="value">{totalKnown}</p>
          <p className="label">Flashcard words marked known</p>
        </div>
      </div>

      {!started && (
        <p className="empty-note" style={{ marginTop: "1.5rem" }}>
          Nothing here yet. Finish a lesson, flip some flashcards, or take a
          quiz and your progress will show up — stored only in this browser.
        </p>
      )}

      <div className="grid-3" style={{ marginTop: "1.5rem" }}>
        {languages.map((lang) => {
          const done = lang.lessonSlugs.filter((s) =>
            completed.has(`${lang.slug}/${s}`),
          ).length;
          const best = progress.quizBest[lang.slug];
          const known = progress.known[lang.slug]?.length ?? 0;
          return (
            <article
              key={lang.slug}
              className="card"
              style={
                {
                  "--card-accent": lang.accent,
                  "--card-soft": lang.accentSoft,
                } as CSSProperties
              }
            >
              <h3>{lang.name}</h3>
              <div
                className="progress-track"
                role="progressbar"
                aria-valuenow={done}
                aria-valuemin={0}
                aria-valuemax={lang.lessonSlugs.length}
                aria-label={`${lang.name} lessons completed`}
              >
                <div
                  className="progress-fill"
                  style={{
                    width: `${(done / lang.lessonSlugs.length) * 100}%`,
                  }}
                />
              </div>
              <p>
                {done}/{lang.lessonSlugs.length} lessons · {known}/
                {lang.vocabCount} words known
                {best !== undefined && ` · quiz best ${best}%`}
              </p>
              <p style={{ marginTop: "0.9rem" }}>
                <Link href={`/learn/${lang.slug}`} className="btn ghost small">
                  Continue {lang.name}
                </Link>
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
