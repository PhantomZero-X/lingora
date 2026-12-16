"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { Icon } from "@/components/Icons";
import { LANGUAGES } from "@/lib/languages";
import { useProgress } from "@/lib/progress";

export default function LanguageCards({
  hrefFor = (slug: string) => `/learn/${slug}`,
  cta = "Start learning",
}: {
  /**
   * Either a function (client callers only) or a path prefix string like
   * "/flashcards" (safe to pass from server components).
   */
  hrefFor?: string | ((slug: string) => string);
  cta?: string;
}) {
  const progress = useProgress();
  const href = (slug: string) =>
    typeof hrefFor === "string" ? `${hrefFor}/${slug}` : hrefFor(slug);

  return (
    <div className="lang-grid">
      {LANGUAGES.map((lang) => {
        const vocab = lang.lessons.reduce((n, l) => n + l.vocab.length, 0);
        const total = lang.lessons.length;
        const done = progress
          ? lang.lessons.filter((lesson) =>
              progress.completed.includes(`${lang.slug}/${lesson.slug}`),
            ).length
          : 0;
        const pct = total > 0 ? Math.round((done / total) * 100) : 0;
        const progressLabel = !progress
          ? "Beginner course"
          : done === 0
            ? "Not started yet"
            : `${done} of ${total} lessons done`;

        return (
          <Link
            key={lang.slug}
            href={href(lang.slug)}
            className="lang-card"
            style={
              {
                "--card-accent": lang.accent,
                "--card-soft": lang.accentSoft,
              } as CSSProperties
            }
            aria-label={`${cta}: ${lang.name}${
              progress && done > 0 ? `, ${progressLabel}` : ""
            }`}
          >
            <div className="lc-head">
              <span className="lc-script" lang={lang.locale} aria-hidden="true">
                {lang.scriptSample}
              </span>
              <span className="lc-native">
                <span lang={lang.locale}>{lang.nativeName}</span>
                <span aria-hidden="true"> · </span>
                {lang.scriptLabel}
              </span>
            </div>
            <div className="lc-body">
              <h3>{lang.name}</h3>
              <p>{lang.tagline}</p>
              <div className="lc-meta">
                <span className="chip accent">{total} lessons</span>
                <span className="chip">{vocab} words</span>
              </div>
              <div
                className="lc-progress"
                style={{ "--pct": `${pct}%` } as CSSProperties}
                aria-hidden="true"
              >
                <span className="lc-progress-fill" />
              </div>
              <span className="lc-progress-label">{progressLabel}</span>
              <div className="lc-cta">
                <span>{cta}</span>
                <Icon name="arrow-right" size={18} />
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
