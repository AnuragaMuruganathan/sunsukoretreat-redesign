/* eslint-disable @next/next/no-img-element */
import meta from "@/lib/images.json";

type Meta = { w: number; h: number; sizes: number[] };
const images = meta as Record<string, Meta>;

type Props = {
  name: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  /** Load immediately without raising fetch priority. */
  eager?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

/**
 * `sizes` for an object-fit: cover image whose box is `vw` wide and `vh` tall on desktop
 * (already multiplied by the image's aspect ratio): the browser needs max(vw, vh).
 */
export const cover = (vw: number, vh: number, mobile = "100vw") =>
  `(max-width: 1023px) ${mobile}, (min-aspect-ratio: ${vh}/${vw}) ${vw}vw, ${vh}vh`;

/** Pre-sized WebP with a srcset; no runtime image optimisation service needed. */
export default function Img({ name, alt, sizes = "50vw", priority, eager, className, style }: Props) {
  const m = images[name];
  if (!m) throw new Error(`Unknown image: ${name}`);
  const largest = m.sizes[m.sizes.length - 1];
  return (
    <img
      src={`/images/${name}-${largest}.webp`}
      srcSet={m.sizes.map((w) => `/images/${name}-${w}.webp ${w}w`).join(", ")}
      sizes={sizes}
      width={m.w}
      height={m.h}
      alt={alt}
      loading={priority || eager ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
      style={style}
    />
  );
}
