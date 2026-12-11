"use client";

import { useState } from "react";
import Img, { cover } from "./Img";
import { EXPERIENCES, wa } from "@/lib/data";

const list = (a: string[]) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`);

/** Experiences double as a planner: guests tap the ones they like and send the list in one message. */
export default function Experiences() {
  const [plan, setPlan] = useState<string[]>([]);
  const toggle = (n: string) => setPlan((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));
  const msg = plan.length
    ? `Hello Sun Suko, during my stay I would like to do: ${list(plan)}.`
    : "Hello Sun Suko, I would like to plan some activities during my stay.";

  return (
    <section id="experiences" className="frame experiences" aria-labelledby="exp-title">
      <div className="exp-intro">
        <h2 id="exp-title" className="h2" data-reveal>Experiences</h2>
        <p data-reveal>Reefs, volcanoes, temples and healing rituals, all a short trip from Pemuteran. We arrange everything for you.</p>
        <p className="exp-plan" aria-live="polite" data-reveal>
          {plan.length ? (
            <>
              <strong>Your plan:</strong> {list(plan)}
            </>
          ) : (
            "Choose the experiences you like to build your plan."
          )}
        </p>
        <div className="exp-actions" data-reveal>
          <a className="btn btn-light" href={wa(msg)} target="_blank" rel="noopener noreferrer">
            {plan.length ? "Send my plan" : "Plan your days"}
          </a>
          {plan.length > 0 && (
            <button type="button" className="exp-clear" onClick={() => setPlan([])}>
              Clear
            </button>
          )}
        </div>
      </div>
      {EXPERIENCES.map((e) => {
        const on = plan.includes(e.name);
        return (
          <article key={e.name} className={`exp-tile${on ? " is-picked" : ""}`} data-reveal>
            <Img name={e.image} alt="" sizes={cover(19, 45, "75vw")} />
            <div className="exp-cap">
              <h3>{e.name}</h3>
              <p>{e.text}</p>
            </div>
            <button type="button" className="exp-pick" aria-pressed={on} aria-label={`Add ${e.name} to my plan`} onClick={() => toggle(e.name)}>
              <span className="exp-mark" aria-hidden="true" />
            </button>
          </article>
        );
      })}
    </section>
  );
}
