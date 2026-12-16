"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/Icons";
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

  const searching = query.trim() !== "";

  return (
    <div>
      <div className="toolbar">
        <label className="sr-only" htmlFor="vocab-search">
          Search {items.length} {langName} words
        </label>
        <div className="search-wrap">
          <Icon name="search" />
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
        <p className="search-count" role="status">
          {searching
            ? `${filtered.length} ${filtered.length === 1 ? "match" : "matches"}`
            : `${items.length} words`}
        </p>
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
              <p className="from-lesson">From: {item.lessonTitle}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
