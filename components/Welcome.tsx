import Img, { cover } from "./Img";
import Zoom from "./Zoom";

const FACTS = [
  "A short walk to Pemuteran beach",
  "Rooms built from recycled Javanese teakwood",
  "Close to Menjangan Island and the National Park",
  "Yoga, detox, spa and holistic healing",
];

const PHOTOS = [
  { name: "hero-lounge", alt: "Lounge inside a traditional Javanese teakwood house" },
  { name: "hero-drone2", alt: "Sun Suko at sunset between the jungle and the hills" },
  { name: "gal-8", alt: "Bougainvillea garden beside the pool" },
];

export default function Welcome() {
  return (
    <section id="about" className="frame welcome" aria-labelledby="welcome-title">
      <div className="welcome-photos">
        <div className="wp wp-a" data-reveal>
          <Img name="hero-lounge" alt={PHOTOS[0].alt} sizes={cover(26, 71, "48vw")} />
          <Zoom items={PHOTOS} index={0} />
        </div>
        <div className="wp wp-b petal" data-reveal data-drift>
          <Img name="hero-drone2" alt={PHOTOS[1].alt} sizes={cover(30, 74, "54vw")} />
          <Zoom items={PHOTOS} index={1} />
        </div>
        <div className="wp wp-c" data-reveal>
          <Img name="gal-8" alt={PHOTOS[2].alt} sizes={cover(26, 52, "48vw")} />
          <Zoom items={PHOTOS} index={2} />
        </div>
      </div>

      <div className="welcome-copy">
        <h2 id="welcome-title" className="h2" data-reveal>Welcome to Sun Suko</h2>
        <p className="lead" data-reveal>
          Away from the crowded south, our boutique retreat sits in a quiet farming area of Pemuteran, between mountain energy and the sea breeze.
        </p>
        <p data-reveal>
          Every room tells its own story, built from Balinese art, natural stone and old Javanese teakwood houses.
        </p>
        <ul className="facts" data-reveal>
          {FACTS.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <a href="#rooms" className="btn btn-dark" data-reveal>Discover our rooms</a>
      </div>
    </section>
  );
}
