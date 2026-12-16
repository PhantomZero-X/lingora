"use client";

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
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" stroke="none" />
        <path d="M15.5 8.5a5 5 0 0 1 0 7" />
        <path d="M18.4 5.6a9 9 0 0 1 0 12.8" />
      </svg>
    </button>
  );
}
