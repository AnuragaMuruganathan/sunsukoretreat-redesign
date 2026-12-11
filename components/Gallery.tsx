"use client";

import Img from "./Img";
import { openViewer } from "@/lib/viewer";
import { GALLERY_A, GALLERY_B, GALLERY_ALT } from "@/lib/data";

const ALL = [...GALLERY_A, ...GALLERY_B];
const ITEMS = ALL.map((name) => ({ name, alt: GALLERY_ALT[name] }));

function Row({ items, reverse, onOpen }: { items: string[]; reverse?: boolean; onOpen: (n: string) => void }) {
  return (
    <div className={`drift${reverse ? " drift-rev" : ""}`}>
      <div className="drift-track">
        {[0, 1].map((copy) =>
          items.map((n) => (
            <button
              key={`${copy}-${n}`}
              type="button"
              className="drift-item"
              onClick={() => onOpen(n)}
              aria-hidden={copy === 1 ? true : undefined}
              tabIndex={copy === 1 ? -1 : 0}
              aria-label={copy === 0 ? `Enlarge: ${GALLERY_ALT[n]}` : undefined}
            >
              <Img name={n} alt={copy === 0 ? GALLERY_ALT[n] : ""} sizes="(max-width: 1023px) 290px, 56vh" />
            </button>
          ))
        )}
      </div>
    </div>
  );
}

export default function Gallery() {
  const open = (n: string) => openViewer(ITEMS, ALL.indexOf(n));
  return (
    <section id="vibe" className="frame gallery" aria-labelledby="vibe-title">
      <div className="gallery-head">
        <h2 id="vibe-title" className="h2" data-reveal>Our vibe</h2>
        <p data-reveal>Slow mornings, warm smiles and golden evenings at Sun Suko.</p>
      </div>
      <Row items={GALLERY_A} onOpen={open} />
      <Row items={GALLERY_B} reverse onOpen={open} />
    </section>
  );
}
