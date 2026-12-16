"use client";

import { useMemo, useState } from "react";
import ListenButton from "./ListenButton";
import type { VocabItem } from "@/lib/types";

export interface ExplorerItem extends VocabItem {
  lessonTitle: string;
}

/** Searchable vocabulary grid. Initial items are server-rendered for SEO. */
export default function VocabExplorer({
  items,
  locale,
  langName,
}: {
  items: ExplorerItem[];
  locale: string;
  langName: string;
}) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) =>
      [item.term, item.reading, item.meaning, item.lessonTitle]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [items, query]);

  return (
    <div>
      <div className="toolbar">
        <label className="muted" htmlFor="vocab-search">
          Search {items.length} {langName} words
        </label>
        <input
          id="vocab-search"
          className="search-input"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by word, reading, or meaning…"
          autoComplete="off"
        />
      </div>
      {filtered.length === 0 ? (
        <p className="empty-note">
          No words match “{query}”. Try a different spelling or meaning.
        </p>
      ) : (
        <div className="vocab-grid">
          {filtered.map((item) => (
            <article key={`${item.lessonTitle}-${item.term}`} className="vocab-card">
              <div className="term-row">
                <div>
                  <h3 className="term" lang={locale}>{item.term}</h3>
                  <p className="reading">{item.reading}</p>
                </div>
                <ListenButton text={item.term} locale={locale} />
              </div>
              <p className="meaning">{item.meaning}</p>
              <div className="example">
                <p lang={locale}>{item.example}</p>
                <p className="translation">{item.exampleMeaning}</p>
              </div>
              <p className="muted" style={{ marginBottom: 0, fontSize: "0.85rem" }}>
                From: {item.lessonTitle}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
