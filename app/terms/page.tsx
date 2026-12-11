import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { TERMS } from "@/lib/terms";
import { wa } from "@/lib/data";
import Img, { cover } from "@/components/Img";

export const metadata: Metadata = {
  title: "Terms & conditions | Sun Suko Boutique Retreat",
  description: "Booking, cancellation, refund, check-in and house rules at Sun Suko Boutique Retreat, Pemuteran.",
};

// Three balanced columns: booking + cancellation | refunds, check-in, occupancy | house rules + law.
const COLUMNS = [TERMS.slice(0, 2), TERMS.slice(2, 5), TERMS.slice(5)];

export default function Terms() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Header base="/" />
      <main id="main">
        <section id="terms" className="frame terms last" aria-labelledby="terms-title">
          <div className="terms-photo">
            <Img name="hero-lounge" alt="Lounge inside a traditional Javanese teakwood house" sizes={cover(26, 80, "0px")} />
          </div>
          <div className="terms-main">
          <div className="terms-head">
            <h1 id="terms-title" className="h2">Terms &amp; conditions</h1>
            <p>By making a booking, guests confirm that they have read and agreed to these terms.</p>
            <a className="btn btn-dark" href={wa("Hello Sun Suko, I have a question about your terms and conditions.")} target="_blank" rel="noopener noreferrer">
              Ask us a question
            </a>
          </div>
          <div className="terms-body">
            {COLUMNS.map((col, c) => (
              <div key={c} className="terms-col">
                {col.map((t) => (
                  <div key={t.title} className="terms-block">
                    <h2>{t.title}</h2>
                    <ul className="ticks">
                      {t.items.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </div>
          </div>
        </section>
      </main>
      <Footer base="/" />
    </>
  );
}
