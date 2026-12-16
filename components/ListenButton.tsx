"use client";

import { Icon } from "@/components/Icons";

export function speak(text: string, locale: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = locale;
  utterance.rate = 0.9;
  const voice = window.speechSynthesis
    .getVoices()
    .find((v) => v.lang.toLowerCase().startsWith(locale.slice(0, 2).toLowerCase()));
  if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
}

export default function ListenButton({
  text,
  locale,
  label,
}: {
  text: string;
  locale: string;
  label?: string;
}) {
  return (
    <button
      type="button"
      className="listen-btn"
      onClick={() => speak(text, locale)}
      aria-label={label ?? `Listen to pronunciation of ${text}`}
      title="Listen"
    >
      <Icon name="speaker" size={19} />
    </button>
  );
}
