import Img, { cover } from "./Img";
import Zoom from "./Zoom";

const POINTS = [
  "Vegan, vegetarian and gluten-free choices",
  "No MSG or artificial flavours",
  "Homemade granola and fresh dark bread",
  "Free drinking water, no plastic bottles",
];

const PHOTOS = [
  { cls: "dm-1", name: "dine-9", alt: "The teakwood restaurant with lanterns", sizes: cover(41, 67, "100vw"), drift: true },
  { cls: "dm-2", name: "dine-3", alt: "Breakfast bowls and juices on a woven table", sizes: cover(18, 62, "50vw") },
  { cls: "dm-3", name: "dine-2", alt: "Smoothie bowl served by the pool", sizes: cover(21, 58, "67vw") },
  { cls: "dm-4", name: "dine-1", alt: "Fresh salad and wheatgrass juice", sizes: cover(21, 58, "67vw") },
  { cls: "dm-5", name: "dine-7", alt: "Layered smoothie by the pool", sizes: cover(18, 62, "50vw") },
];

export default function Dining() {
  return (
    <section id="restaurant" className="frame dining" aria-labelledby="dining-title">
      <div className="dining-copy">
        <h2 id="dining-title" className="h2" data-reveal>Restaurant</h2>
        <p data-reveal>
          Asian and Western creations, local dishes, fresh salads and soups, cooked from seasonal produce bought from local farmers and fishermen.
        </p>
        <ul className="ticks" data-reveal>
          {POINTS.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
      {PHOTOS.map((p, i) => (
        <figure key={p.name} className={`dm ${p.cls}`} data-reveal data-drift={p.drift || undefined}>
          <Img name={p.name} alt={p.alt} sizes={p.sizes} />
          <Zoom items={PHOTOS} index={i} />
        </figure>
      ))}
    </section>
  );
}
