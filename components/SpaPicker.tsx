"use client";

import { useState } from "react";
import { wa } from "@/lib/data";

const TREATMENTS = [
  "Balinese massage",
  "Aromatherapy massage",
  "Hot stone massage",
  "Reflexology",
  "Body scrub",
  "Body mask",
  "Candlenut facial",
  "Beauty packages",
];

const list = (a: string[]) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`);

/** Treatment chips are toggles; the booking message carries whatever the guest picked. */
export default function SpaPicker() {
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (t: string) => setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));
  const msg = picked.length
    ? `Hello Sun Suko, I would like to book: ${list(picked)}.`
    : "Hello Sun Suko, I would like to book a spa treatment.";

  return (
    <>
      <div className="chips" role="group" aria-label="Choose treatments" data-reveal>
        {TREATMENTS.map((t) => {
          const on = picked.includes(t);
          return (
            <button key={t} type="button" className="chip" aria-pressed={on} onClick={() => toggle(t)}>
              <span className="chip-mark" aria-hidden="true" />
              {t}
            </button>
          );
        })}
      </div>
      <a className="btn btn-light" href={wa(msg)} target="_blank" rel="noopener noreferrer" data-reveal>
        {picked.length ? "Book these treatments" : "Book a treatment"}
      </a>
    </>
  );
}
