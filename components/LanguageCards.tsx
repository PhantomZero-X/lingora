import Link from "next/link";
import type { CSSProperties } from "react";
import { LANGUAGES } from "@/lib/languages";

export default function LanguageCards({
  hrefFor = (slug: string) => `/learn/${slug}`,
  cta = "Start learning",
}: {
  hrefFor?: (slug: string) => string;
  cta?: string;
}) {
  return (
    <div className="lang-grid">
      {LANGUAGES.map((lang) => {
        const vocab = lang.lessons.reduce((n, l) => n + l.vocab.length, 0);
        return (
          <Link
            key={lang.slug}
            href={hrefFor(lang.slug)}
            className="lang-card"
            style={
              {
                "--card-accent": lang.accent,
                "--card-soft": lang.accentSoft,
              } as CSSProperties
            }
            aria-label={`${cta}: ${lang.name}`}
          >
            <span className="script" lang={lang.locale} aria-hidden="true">
              {lang.scriptSample}
            </span>
            <h3>{lang.name}</h3>
            <span className="native" lang={lang.locale}>
              {lang.nativeName} · {lang.scriptLabel}
            </span>
            <p>{lang.tagline}</p>
            <span className="meta">
              <span className="chip accent">{lang.lessons.length} lessons</span>
              <span className="chip">{vocab} words</span>
              <span className="chip">{lang.speakers}</span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
