"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Img from "./Img";
import { VIEWER_EVENT, type ViewerItem } from "@/lib/viewer";

type State = { items: ViewerItem[]; index: number } | null;

/** Shared lightbox: opened by gallery strips and by the zoom buttons on section photos. No counter, no autoplay. */
export default function Viewer() {
  const [state, setState] = useState<State>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      opener.current = document.activeElement as HTMLElement | null;
      setState((e as CustomEvent<NonNullable<State>>).detail);
    };
    window.addEventListener(VIEWER_EVENT, onOpen);
    return () => window.removeEventListener(VIEWER_EVENT, onOpen);
  }, []);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (state && !d.open) d.showModal();
    if (!state && d.open) d.close();
  }, [state]);

  const close = useCallback(() => {
    setState(null);
    opener.current?.focus({ preventScroll: true });
  }, []);

  const step = useCallback((dir: number) => {
    setState((s) => (s ? { ...s, index: (s.index + dir + s.items.length) % s.items.length } : s));
  }, []);

  const item = state?.items[state.index];
  const many = (state?.items.length ?? 0) > 1;

  return (
    <dialog
      ref={dlg}
      className="lightbox"
      aria-label="Photo viewer"
      onClose={close}
      onClick={(e) => e.target === e.currentTarget && close()}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      {item && (
        <figure key={item.name}>
          <Img name={item.name} alt={item.alt} sizes="90vw" priority />
          <figcaption>{item.alt}</figcaption>
        </figure>
      )}
      <button type="button" className="lb-btn lb-close" onClick={close} aria-label="Close photo">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
      {many && (
        <>
          <button type="button" className="lb-btn lb-prev" onClick={() => step(-1)} aria-label="Previous photo">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" className="lb-btn lb-next" onClick={() => step(1)} aria-label="Next photo">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </>
      )}
    </dialog>
  );
}
