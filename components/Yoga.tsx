import Img from "./Img";
import { EMAIL, wa } from "@/lib/data";

const LEDGER = [
  { t: "Open yoga hall", d: "Wooden parquet for groups up to 25" },
  { t: "Mats provided", d: "Sunrise practice with a mountain view" },
  { t: "16-metre pool", d: "Frangipani shade and sun loungers" },
  { t: "Retreat menus", d: "Vegan, vegetarian, gluten-free or special diets" },
];

export default function Yoga() {
  return (
    <section id="yoga" className="frame yoga" aria-labelledby="yoga-title">
      <div className="yoga-bg" data-parallax>
        <Img name="yoga-2" alt="Yoga on the open wooden deck at sunset" sizes="(min-aspect-ratio: 140/100) 100vw, 140vh" />
      </div>
      <div className="yoga-shade" aria-hidden="true" />

      <div className="yoga-copy">
        <h2 id="yoga-title" className="h2" data-reveal>Yoga at Sun Suko</h2>
        <p data-reveal>
          An oasis of peace for retreats, meditation, workshops and private groups, with the soothing energy of the sacred hills around you.
        </p>
        <div className="yoga-actions" data-reveal>
          <a className="btn btn-light" href={`mailto:${EMAIL}?subject=Retreat%20inquiry`}>Retreat inquiry</a>
          <a className="btn btn-ghost" href={wa("Hello Sun Suko, I would like to ask about hosting a retreat.")} target="_blank" rel="noopener noreferrer">
            Ask on WhatsApp
          </a>
        </div>
      </div>

      <ul className="ledger">
        {LEDGER.map((l) => (
          <li key={l.t} data-reveal>
            <strong>{l.t}</strong>
            <span>{l.d}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
