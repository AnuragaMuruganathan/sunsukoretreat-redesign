"use client";

import { openViewer, type ViewerItem } from "@/lib/viewer";

/** Transparent button laid over a photo: opens it large in the shared viewer, with its section's other photos. */
export default function Zoom({ items, index }: { items: ViewerItem[]; index: number }) {
  return (
    <button type="button" className="zoom" aria-label={`Enlarge photo: ${items[index].alt}`} onClick={() => openViewer(items, index)}>
      <span aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" /></svg>
      </span>
    </button>
  );
}
