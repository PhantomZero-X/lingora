"use client";

import { useEffect, useState } from "react";

/**
 * Local-only progress, persisted in localStorage. No account, no server.
 * Shape is versioned so future changes can migrate instead of breaking.
 */
export interface Progress {
  /** Completed lesson keys: "<lang>/<lesson-slug>". */
  completed: string[];
  /** Best quiz score per language slug, as a percentage 0-100. */
  quizBest: Record<string, number>;
  /** Flashcard terms marked "know" per language slug. */
  known: Record<string, string[]>;
  /** ISO dates (yyyy-mm-dd, local) with any study activity. */
  activeDays: string[];
}

const KEY = "lingora:progress:v1";
export const EMPTY: Progress = {
  completed: [],
  quizBest: {},
  known: {},
  activeDays: [],
};

export function loadProgress(): Progress {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<Progress>;
    return {
      completed: Array.isArray(parsed.completed) ? parsed.completed : [],
      quizBest: parsed.quizBest ?? {},
      known: parsed.known ?? {},
      activeDays: Array.isArray(parsed.activeDays) ? parsed.activeDays : [],
    };
  } catch {
    return EMPTY;
  }
}

function todayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function saveProgress(next: Progress): Progress {
  const withToday = next.activeDays.includes(todayKey())
    ? next
    : { ...next, activeDays: [...next.activeDays, todayKey()] };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(withToday));
  } catch {
    // Storage full/blocked: progress simply won't persist.
  }
  window.dispatchEvent(new CustomEvent("lingora:progress"));
  return withToday;
}

export function updateProgress(fn: (p: Progress) => Progress): Progress {
  return saveProgress(fn(loadProgress()));
}

/** Consecutive-day streak ending today (or yesterday, if today not yet active). */
export function currentStreak(activeDays: string[]): number {
  const set = new Set(activeDays);
  let streak = 0;
  const cursor = new Date();
  if (!set.has(todayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  while (set.has(todayKey(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

/**
 * Hydration-safe progress hook: returns null during SSR/first paint,
 * then the real value after mount, and stays in sync across components.
 */
export function useProgress(): Progress | null {
  const [progress, setProgress] = useState<Progress | null>(null);
  useEffect(() => {
    const refresh = () => setProgress(loadProgress());
    refresh();
    window.addEventListener("lingora:progress", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("lingora:progress", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  return progress;
}
