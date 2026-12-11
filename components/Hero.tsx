"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Img from "./Img";
import BookingStrip from "./BookingStrip";
import { wa } from "@/lib/data";

const SLIDES = [
  { name: "hero-drone", alt: "Aerial view of Sun Suko's teakwood houses around the pool" },
  { name: "gal-5", alt: "The pool with colourful umbrellas and loungers" },
  { name: "owl-3", alt: "Mountain view over the pool at sunset" },
  { name: "hero-village", alt: "The retreat's thatched roofs among the trees" },
];

const TITLE = "Sun Suko Boutique Retreat";

export default function Hero() {
  const [index, setIndex] = useState(0);
  // Only the current slide and the next one are mounted, so the first load fetches one hero image.
  const [mounted, setMounted] = useState(1);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const warm = window.setTimeout(() => setMounted(2), 2500);
    const t = window.setInterval(() => {
      setIndex((i) => {
        const n = (i + 1) % SLIDES.length;
        setMounted((m) => Math.max(m, Math.min(SLIDES.length, n + 2)));
        return n;
      });
    }, 6500);
    return () => {
      window.clearInterval(t);
      window.clearTimeout(warm);
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-word > span", { yPercent: 110, duration: 0.9, ease: "power3.out", stagger: 0.08, delay: 0.1 });
        gsap.from(".hero-sub, .hero-actions", { opacity: 0, y: 14, duration: 0.6, ease: "power2.out", stagger: 0.1, delay: 0.55 });
      });
    },
    { scope: root }
  );

  return (
    <section id="home" ref={root} className="frame hero" aria-label="Welcome">
      <div className="hero-media">
        {SLIDES.slice(0, mounted).map((s, i) => (
          <div key={s.name} className={`hero-slide${i === index ? " is-on" : ""}`} aria-hidden={i !== index}>
            <Img name={s.name} alt={s.alt} sizes="(min-aspect-ratio: 3/2) 100vw, 150vh" priority={i === 0} />
          </div>
        ))}
      </div>
      <div className="hero-shade" aria-hidden="true" />

      <div className="hero-body">
        <h1 className="hero-title" aria-label={TITLE}>
          {TITLE.split(" ").map((w, i, a) => (
            <Fragment key={i}>
              <span className="hero-word" aria-hidden="true">
                <span>{w}</span>
              </span>
              {i < a.length - 1 ? " " : null}
            </Fragment>
          ))}
        </h1>
        <p className="hero-sub">Between the sacred hills of Pemuteran and the calm sea of North West Bali.</p>
        <div className="hero-actions">
          <a href="#rooms" className="btn btn-light">View rooms</a>
          <a href={wa("Hello Sun Suko, I would like to make a reservation.")} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
            Chat on WhatsApp
          </a>
        </div>
      </div>

      <BookingStrip />
    </section>
  );
}
