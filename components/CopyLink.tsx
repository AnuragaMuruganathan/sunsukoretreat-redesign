"use client";

import { useEffect, useState } from "react";

/** A contact link with a small copy button and a brief, announced confirmation. */
export default function CopyLink({ href, text, label }: { href: string; text: string; label: string }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setDone(false), 1800);
    return () => clearTimeout(t);
  }, [done]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
    } catch {
      window.location.href = href;
    }
  };

  return (
    <span className="copy-line">
      <a href={href}>{text}</a>
      <button type="button" className={`copy-btn${done ? " is-done" : ""}`} onClick={copy} aria-label={`Copy ${label}`}>
        {done ? "Copied" : "Copy"}
      </button>
      <span className="sr-only" aria-live="polite">{done ? `${label} copied` : ""}</span>
    </span>
  );
}
