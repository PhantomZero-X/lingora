"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { speak } from "./ListenButton";
import { shuffle } from "@/lib/quiz";
import { updateProgress, useProgress } from "@/lib/progress";
import type { VocabItem } from "@/lib/types";

export default function Flashcards({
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
  const [order, setOrder] = useState<number[]>(() => vocab.map((_, i) => i));
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [sessionKnown, setSessionKnown] = useState(0);
  const [sessionSeen, setSessionSeen] = useState(0);

  // Shuffle once on mount (client-only, so SSR output stays stable).
  useEffect(() => {
    setOrder(shuffle(vocab.map((_, i) => i), Math.random));
    setPos(0);
  }, [vocab]);

  const card = vocab[order[pos % order.length]];
  const knownCount = progress?.known[langSlug]?.length ?? 0;

  const next = useCallback(() => {
    setFlipped(false);
    setPos((p) => p + 1);
  }, []);

  const mark = (know: boolean) => {
    setSessionSeen((n) => n + 1);
    if (know) {
      setSessionKnown((n) => n + 1);
      updateProgress((p) => {
        const existing = p.known[langSlug] ?? [];
        return {
          ...p,
          known: {
            ...p.known,
            [langSlug]: existing.includes(card.term)
              ? existing
              : [...existing, card.term],
          },
        };
      });
    }
    next();
  };

  const reshuffle = () => {
    setOrder(shuffle(vocab.map((_, i) => i), Math.random));
    setPos(0);
    setFlipped(false);
    setSessionKnown(0);
    setSessionSeen(0);
  };

  const positionLabel = useMemo(
    () => `Card ${(pos % order.length) + 1} of ${order.length}`,
    [pos, order.length],
  );

  return (
    <div
      className="flash-wrap"
      style={{ "--card-accent": accent } as CSSProperties}
    >
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={knownCount}
        aria-valuemin={0}
        aria-valuemax={vocab.length}
        aria-label={`${langName} words marked as known`}
      >
        <div
          className="progress-fill"
          style={{ width: `${(knownCount / vocab.length) * 100}%` }}
        />
      </div>

      <button
        type="button"
        className="flash-card"
        onClick={() => setFlipped(!flipped)}
        aria-label={
          flipped
            ? `Meaning: ${card.meaning}. Activate to see the ${langName} word again.`
            : `${langName} word: ${card.term}. Activate to reveal the meaning.`
        }
      >
        {flipped ? (
          <span>
            <span className="meaning">{card.meaning}</span>
            <span className="reading" style={{ display: "block" }}>
              <span lang={locale}>{card.term}</span> · {card.reading}
            </span>
            <span className="hint" style={{ display: "block" }} lang={locale}>
              {card.example}
            </span>
            <span className="hint" style={{ display: "block", marginTop: "0.3rem" }}>
              {card.exampleMeaning}
            </span>
          </span>
        ) : (
          <span>
            <span className="term" lang={locale}>{card.term}</span>
            <span className="reading" style={{ display: "block" }}>
              {card.reading}
            </span>
            <span className="hint" style={{ display: "block" }}>
              Tap the card to reveal the meaning
            </span>
          </span>
        )}
      </button>

      <div className="flash-controls">
        <button
          type="button"
          className="btn ghost small"
          onClick={() => speak(card.term, locale)}
          aria-label={`Listen to ${card.term}`}
        >
          Listen
        </button>
        <button type="button" className="btn ghost small" onClick={() => mark(false)}>
          Still learning
        </button>
        <button type="button" className="btn small" onClick={() => mark(true)}>
          I know this
        </button>
        <button type="button" className="btn ghost small" onClick={reshuffle}>
          Shuffle deck
        </button>
      </div>

      <p className="progress-line" role="status">
        {positionLabel} · {knownCount} of {vocab.length} words marked known
        {sessionSeen > 0 && ` · this session: ${sessionKnown}/${sessionSeen} known`}
      </p>
    </div>
  );
}
