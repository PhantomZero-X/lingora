"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { Icon } from "@/components/Icons";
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

  const finished = pos >= order.length;
  const card = finished ? undefined : vocab[order[pos]];
  const knownCount = progress?.known[langSlug]?.length ?? 0;

  const next = useCallback(() => {
    setFlipped(false);
    setPos((p) => p + 1);
  }, []);

  const mark = (know: boolean) => {
    if (!card) return;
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

  const restart = (sameOrder: boolean) => {
    if (!sameOrder) {
      setOrder(shuffle(vocab.map((_, i) => i), Math.random));
    }
    setPos(0);
    setFlipped(false);
    setSessionKnown(0);
    setSessionSeen(0);
  };

  const positionLabel = useMemo(
    () => `Card ${Math.min(pos + 1, order.length)} of ${order.length}`,
    [pos, order.length],
  );

  if (finished || !card) {
    return (
      <div
        className="flash-wrap"
        style={{ "--card-accent": accent } as CSSProperties}
      >
        <div className="deck-done card">
          <span className="icon-tile" aria-hidden="true">
            <Icon name="trophy" />
          </span>
          <h2>Deck complete</h2>
          <p role="status">
            This session: {sessionKnown}/{sessionSeen} known · {knownCount} of{" "}
            {vocab.length} {langName} words marked known overall.
          </p>
          <div className="flash-controls">
            <button type="button" className="btn" onClick={() => restart(false)}>
              <Icon name="shuffle" /> Shuffle &amp; restart
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => restart(true)}
            >
              <Icon name="restart" /> Review again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="flash-wrap"
      style={{ "--card-accent": accent } as CSSProperties}
    >
      <div className="flash-meta">
        <span>{positionLabel}</span>
        <span>
          {knownCount} of {vocab.length} known
        </span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={pos}
        aria-valuemin={0}
        aria-valuemax={order.length}
        aria-label={`${langName} flashcard deck progress`}
      >
        <div
          className="progress-fill"
          style={{ width: `${(pos / order.length) * 100}%` }}
        />
      </div>

      <button
        type="button"
        className="flash-scene"
        onClick={() => setFlipped(!flipped)}
        aria-label={
          flipped
            ? `Meaning: ${card.meaning}. Activate to see the ${langName} word again.`
            : `${langName} word: ${card.term}. Activate to reveal the meaning.`
        }
      >
        <span className={`flash-card3d${flipped ? " flipped" : ""}`}>
          <span className="flash-face front" aria-hidden={flipped}>
            <span className="flash-tag">{langName}</span>
            <span className="flash-term" lang={locale}>{card.term}</span>
            <span className="flash-reading">{card.reading}</span>
            <span className="flash-hint">
              <Icon name="restart" /> Tap to flip
            </span>
          </span>
          <span className="flash-face back" aria-hidden={!flipped}>
            <span className="flash-tag">Meaning</span>
            <span className="flash-meaning">{card.meaning}</span>
            <span className="flash-reading">
              <span lang={locale}>{card.term}</span> · {card.reading}
            </span>
            <span className="flash-example">
              <span lang={locale}>{card.example}</span>
              <span>{card.exampleMeaning}</span>
            </span>
          </span>
        </span>
      </button>

      <div className="flash-controls">
        <button
          type="button"
          className="btn-learning"
          onClick={() => mark(false)}
        >
          <Icon name="x" /> Still learning
        </button>
        <button type="button" className="btn-know" onClick={() => mark(true)}>
          <Icon name="check" /> I know this
        </button>
      </div>

      <div className="flash-tools">
        <button
          type="button"
          className="tool-btn"
          onClick={() => speak(card.term, locale)}
          aria-label={`Listen to ${card.term}`}
        >
          <Icon name="speaker" /> Listen
        </button>
        <button
          type="button"
          className="tool-btn"
          onClick={() => restart(false)}
        >
          <Icon name="shuffle" /> Shuffle
        </button>
        <button
          type="button"
          className="tool-btn"
          onClick={() => restart(true)}
        >
          <Icon name="restart" /> Restart
        </button>
      </div>

      <p className="progress-line" role="status">
        {positionLabel} · {knownCount} of {vocab.length} words marked known
        {sessionSeen > 0 && ` · this session: ${sessionKnown}/${sessionSeen} known`}
      </p>
    </div>
  );
}
