import Img, { cover } from "./Img";
import Zoom from "./Zoom";
import SpaPicker from "./SpaPicker";

const PHOTOS = [
  { name: "spa-2", alt: "Balinese massage at the Sun Suko spa" },
  { name: "spa-3", alt: "Homemade scrubs of coffee, rice and spices" },
  { name: "spa-4", alt: "Frangipani flower bowl" },
  { name: "spa-6", alt: "Spa products with flowers on banana leaf" },
  { name: "spa-5", alt: "Treatment room with batik covers" },
];

export default function Spa() {
  return (
    <section id="spa" className="frame spa" aria-labelledby="spa-title">
      <div className="spa-left">
      <div className="spa-copy">
        <h2 id="spa-title" className="h2" data-reveal>Spa</h2>
        <p data-reveal>
          Our homemade products use only natural ingredients: coffee and charcoal or red rice and cinnamon scrubs, and candlenut facial masks.
        </p>
        <SpaPicker />
      </div>
      <div className="spa-room" data-reveal>
        <Img name="spa-5" alt={PHOTOS[4].alt} sizes={cover(40, 42, "100vw")} />
        <Zoom items={PHOTOS} index={4} />
      </div>
      </div>

      <div className="spa-media">
        <div className="spa-main" data-drift>
          <Img name="spa-2" alt={PHOTOS[0].alt} sizes={cover(61, 96, "100vw")} />
          <Zoom items={PHOTOS} index={0} />
        </div>
        <div className="spa-row">
          <div className="spa-small" data-reveal>
            <Img name="spa-3" alt={PHOTOS[1].alt} sizes={cover(20, 42, "50vw")} />
            <Zoom items={PHOTOS} index={1} />
          </div>
          <div className="spa-small" data-reveal>
            <Img name="spa-4" alt={PHOTOS[2].alt} sizes={cover(20, 42, "50vw")} />
            <Zoom items={PHOTOS} index={2} />
          </div>
          <div className="spa-small" data-reveal>
            <Img name="spa-6" alt={PHOTOS[3].alt} sizes={cover(20, 42, "50vw")} />
            <Zoom items={PHOTOS} index={3} />
          </div>
        </div>
      </div>
    </section>
  );
}
