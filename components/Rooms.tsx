"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Img, { cover } from "./Img";
import { ROOMS, wa } from "@/lib/data";
import { preload, tabKey, within } from "@/lib/preload";

const STAGE = cover(50, 138, "100vw");

const GROUPS = [
  { key: "Suite", label: "Suites" },
  { key: "Premium", label: "Premium rooms" },
  { key: "Supreme", label: "Supreme rooms" },
  { key: "Deluxe", label: "Deluxe rooms" },
] as const;

export default function Rooms() {
  const [roomId, setRoomId] = useState(ROOMS[0].id);
  const [shot, setShot] = useState(0);
  const reduce = useReducedMotion();
  const room = ROOMS.find((r) => r.id === roomId)!;
  const want = room.images[shot];
  // The stage keeps showing the current photo until the next one has downloaded and decoded,
  // so the reveal never animates an empty panel on slow connections.
  const [img, setImg] = useState(want);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    let live = true;
    within(preload(want, STAGE), 5000).then(() => live && setImg(want));
    return () => {
      live = false;
    };
  }, [want]);

  const pick = (id: string) => {
    setRoomId(id);
    setShot(0);
  };
  const warm = (id: string) => {
    const r = ROOMS.find((x) => x.id === id);
    if (r) preload(r.images[0], STAGE);
  };
  const onKey = (e: React.KeyboardEvent) => {
    const i = ROOMS.findIndex((r) => r.id === roomId);
    const next = tabKey(e, i, ROOMS.length);
    if (next === null) return;
    pick(ROOMS[next].id);
    tabs.current[next]?.focus();
  };

  return (
    <section id="rooms" className="frame rooms" aria-labelledby="rooms-title">
      <div className="rooms-list">
        <h2 id="rooms-title" className="h2" data-reveal>Our rooms</h2>
        <div className="rooms-groups" role="tablist" aria-label="Rooms" aria-orientation="vertical" onKeyDown={onKey}>
          {GROUPS.map((g) => (
            <div key={g.key} className="rooms-group">
              <p className="rooms-group-name">{g.label}</p>
              {ROOMS.filter((r) => r.category === g.key).map((r) => (
                <button
                  key={r.id}
                  type="button"
                  role="tab"
                  id={`tab-${r.id}`}
                  aria-selected={r.id === roomId}
                  aria-controls="room-panel"
                  tabIndex={r.id === roomId ? 0 : -1}
                  ref={(el) => {
                    tabs.current[ROOMS.indexOf(r)] = el;
                  }}
                  className="room-tab"
                  onClick={() => pick(r.id)}
                  onPointerEnter={() => warm(r.id)}
                  onFocus={() => warm(r.id)}
                >
                  {r.name}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="rooms-stage">
        <AnimatePresence initial={false}>
          <motion.div
            key={img}
            className="rooms-img"
            initial={reduce ? { opacity: 0 } : { clipPath: "circle(0% at 50% 100%)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "circle(150% at 50% 100%)" }}
            exit={{ opacity: 0, transition: { duration: 0.2, delay: 0.55 } }}
            transition={{ duration: 0.75, ease: [0.65, 0, 0.35, 1] }}
          >
            <Img name={img} alt={`${ROOMS.find((r) => r.images.includes(img))?.name ?? room.name} at Sun Suko`} sizes={STAGE} eager />
          </motion.div>
        </AnimatePresence>
      </div>

      <div id="room-panel" className="rooms-info" role="tabpanel" aria-labelledby={`tab-${room.id}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={room.id}
            className="rooms-info-inner"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="h3">{room.name}</h3>
            <p>{room.text}</p>
            <dl className="specs">
              <div><dt>Size</dt><dd>{room.size}</dd></div>
              <div><dt>Bed</dt><dd>{room.bed}</dd></div>
              <div><dt>View</dt><dd>{room.view}</dd></div>
              <div><dt>Sleeps</dt><dd>{room.guests}</dd></div>
            </dl>
            <p className="price">
              <span>From</span> Rp {room.price} <span>per night</span>
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="thumbs" aria-label={`${room.name} photos`}>
          {room.images.map((name, i) =>
            i === shot ? null : (
              <button
                key={name}
                type="button"
                className="thumb"
                aria-label={`Show another photo of ${room.name}`}
                onClick={() => setShot(i)}
                onPointerEnter={() => preload(name, STAGE)}
              >
                <Img name={name} alt="" sizes="(max-width: 1023px) 50vw, 24vw" />
              </button>
            )
          )}
        </div>

        <a className="btn btn-dark" href={wa(`Hello Sun Suko, I would like to book the ${room.name}.`)} target="_blank" rel="noopener noreferrer">
          Book {room.name}
        </a>
      </div>
    </section>
  );
}
