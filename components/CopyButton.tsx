"use client";

import { useState } from "react";
import { Icon } from "@/components/Icons";

export default function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };
  return (
    <button
      type="button"
      className={`listen-btn copy-btn${copied ? " copied" : ""}`}
      onClick={copy}
      aria-label={`Copy phrase: ${text}`}
      title={copied ? "Copied" : "Copy"}
    >
      <Icon name={copied ? "check" : "copy"} size={18} />
      <span className="sr-only">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}
