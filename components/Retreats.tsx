"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Img, { cover } from "./Img";
import { RETREATS, wa } from "@/lib/data";
import { tabKey } from "@/lib/preload";

export default function Retreats() {
  const [durId, setDurId] = useState(RETREATS[0].id);
  const [packIdx, setPackIdx] = useState(0);
  const dur = RETREATS.find((d) => d.id === durId)!;
  const pack = dur.packs[packIdx] ?? dur.packs[0];
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: React.KeyboardEvent) => {
    const next = tabKey(e, packIdx, dur.packs.length);
    if (next === null) return;
    setPackIdx(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="retreats" className="frame retreats" aria-labelledby="retreats-title">
      <div className="retreats-left">
      <div className="retreats-pick">
        <h2 id="retreats-title" className="h2" data-reveal>Yoga retreats</h2>
        <div className="seg" role="group" aria-label="Retreat length">
          {RETREATS.map((d) => (
            <button
              key={d.id}
              type="button"
              aria-pressed={d.id === durId}
              onClick={() => {
                setDurId(d.id);
                setPackIdx(0);
              }}
            >
              {d.label}
              <small>from {d.from}</small>
            </button>
          ))}
        </div>
        <div className="pack-list" role="tablist" aria-label="Packages" aria-orientation="vertical" onKeyDown={onKey}>
          {dur.packs.map((p, i) => (
            <button
              key={p.name}
              type="button"
              role="tab"
              id={`pack-${i}`}
              aria-selected={i === packIdx}
              aria-controls="pack-panel"
              tabIndex={i === packIdx ? 0 : -1}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              className="pack-tab"
              onClick={() => setPackIdx(i)}
            >
              {p.name}
            </button>
          ))}
        </div>
        <p className="retreats-note">Customise your own package, sightseeing included. Ask us for last-minute prices.</p>
      </div>
      <div className="retreats-side" data-reveal data-drift>
        <Img name="yoga-5" alt="Two guests chatting on the balcony above the pool" sizes={cover(40, 60, "100vw")} />
      </div>
      </div>

      <div className="retreats-right">
      <div className="retreats-photo">
        <AnimatePresence initial={false}>
          <motion.div
            key={dur.image}
            className="retreats-photo-in"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Img name={dur.image} alt="Yoga practice in the open hall" sizes={cover(61, 90, "100vw")} />
          </motion.div>
        </AnimatePresence>
      </div>


      <div id="pack-panel" className="retreats-detail" role="tabpanel" aria-labelledby={`pack-${packIdx}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={dur.id + pack.name}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.28 }}
            className="retreats-detail-in"
          >
            <h3 className="h3">{pack.name}</h3>
            <ul className="ticks inclusions">
              {pack.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
        <div className="retreats-cta">
          <a className="btn btn-dark" href={wa(`Hello Sun Suko, I am interested in the ${dur.label} "${pack.name}" retreat package.`)} target="_blank" rel="noopener noreferrer">
            Enquire about this package
          </a>
        </div>
      </div>
      </div>
    </section>
  );
}
