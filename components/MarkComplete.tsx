"use client";

import { Icon } from "@/components/Icons";
import { updateProgress, useProgress } from "@/lib/progress";

export default function MarkComplete({
  langSlug,
  lessonSlug,
}: {
  langSlug: string;
  lessonSlug: string;
}) {
  const progress = useProgress();
  const key = `${langSlug}/${lessonSlug}`;
  const done = progress?.completed.includes(key) ?? false;

  const toggle = () => {
    updateProgress((p) => ({
      ...p,
      completed: done
        ? p.completed.filter((k) => k !== key)
        : [...p.completed, key],
    }));
  };

  return (
    <button
      type="button"
      className={`btn${done ? " ghost done" : ""}`}
      onClick={toggle}
      aria-pressed={done}
      disabled={progress === null}
    >
      <Icon name="check" />
      {done ? "Completed — tap to undo" : "Mark lesson complete"}
    </button>
  );
}
