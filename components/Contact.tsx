import Img, { cover } from "./Img";
import CopyLink from "./CopyLink";
import { ADDRESS, EMAIL, MAP_URL, PHONE, WHATSAPP, wa } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="frame contact last" aria-labelledby="contact-title">
      <div className="contact-photo petal" data-reveal data-drift>
        <Img name="contact-1" alt="Mountain view over the jungle from the Batik room" sizes={cover(30, 116, "100vw")} />
      </div>

      <div className="contact-copy">
        <h2 id="contact-title" className="h2" data-reveal>Ready for your next step?</h2>
        <p data-reveal>Explore the unspoilt nature and authentic atmosphere of North West Bali.</p>
        <address className="contact-lines" data-reveal>
          <span>{ADDRESS[0]}</span>
          <span>{ADDRESS[1]}</span>
          <CopyLink href={`tel:+${WHATSAPP}`} text={PHONE} label="phone number" />
          <CopyLink href={`mailto:${EMAIL}`} text={EMAIL} label="email address" />
        </address>
        <div className="contact-actions" data-reveal>
          <a className="btn btn-dark" href={wa("Hello Sun Suko, I would like to make a reservation.")} target="_blank" rel="noopener noreferrer">
            Make a reservation
          </a>
          <a className="btn btn-line" href={MAP_URL} target="_blank" rel="noopener noreferrer">Get directions</a>
        </div>
      </div>

      <div className="contact-map" data-reveal>
        <iframe
          title="Map to Sun Suko Boutique Retreat, Pemuteran"
          src="https://www.google.com/maps?q=Sun%20Suko%20Boutique%20Retreat%2C%20Pemuteran%2C%20Bali&z=14&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
