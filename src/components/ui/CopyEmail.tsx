"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="label rounded-[4px_7px_5px_8px] border-[1.5px] border-ink-2 px-3 py-1 !text-ink-2 transition-colors hover:bg-ink hover:!text-paper"
      aria-live="polite"
    >
      {copied ? "copied ✓" : "copy"}
    </button>
  );
}
