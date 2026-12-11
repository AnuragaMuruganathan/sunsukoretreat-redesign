import meta from "@/lib/images.json";

type Meta = { w: number; h: number; sizes: number[] };
const images = meta as Record<string, Meta>;
const cache = new Map<string, Promise<void>>();

/** Download and decode an image with the same srcset/sizes the page uses, so the real <img> hits the cache. */
export function preload(name: string, sizes: string): Promise<void> {
  const key = `${name}|${sizes}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const m = images[name];
  if (!m || typeof window === "undefined") return Promise.resolve();
  const img = new Image();
  img.decoding = "async";
  img.sizes = sizes;
  img.srcset = m.sizes.map((w) => `/images/${name}-${w}.webp ${w}w`).join(", ");
  img.src = `/images/${name}-${m.sizes[m.sizes.length - 1]}.webp`;
  const p = img.decode().catch(() => undefined);
  cache.set(key, p);
  return p;
}

/** Resolve when the promise settles or after `ms`, whichever is first. */
export const within = (p: Promise<void>, ms: number) =>
  Promise.race([p, new Promise<void>((r) => window.setTimeout(r, ms))]);

/** Arrow / Home / End handling for a list of tabs with roving tabindex. Returns the new index or null. */
export function tabKey(e: React.KeyboardEvent, index: number, count: number): number | null {
  const k = e.key;
  let next: number | null = null;
  if (k === "ArrowDown" || k === "ArrowRight") next = (index + 1) % count;
  else if (k === "ArrowUp" || k === "ArrowLeft") next = (index - 1 + count) % count;
  else if (k === "Home") next = 0;
  else if (k === "End") next = count - 1;
  if (next !== null) e.preventDefault();
  return next;
}
