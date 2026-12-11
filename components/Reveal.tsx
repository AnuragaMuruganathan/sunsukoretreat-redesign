"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * One controller for all scroll reveals: elements with [data-reveal] rise and fade in once
 * when their section enters. Only transform/opacity are animated, final layout is reserved,
 * nothing is pinned, and every element is clipped by its own section.
 */
export default function Reveal() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("main > section").forEach((section) => {
        const items = section.querySelectorAll<HTMLElement>("[data-reveal]");
        if (!items.length) return;
        gsap.from(items, {
          opacity: 0,
          y: 22,
          duration: 0.55,
          ease: "power2.out",
          stagger: { amount: Math.min(0.35, items.length * 0.06) },
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: section, start: "top 85%", once: true },
        });
      });

      // Gentle parallax that stays inside the yoga section (image is oversized and clipped).
      const bg = document.querySelector<HTMLElement>("[data-parallax] img");
      if (bg) {
        gsap.fromTo(
          bg,
          { yPercent: -5 },
          { yPercent: 5, ease: "none", scrollTrigger: { trigger: bg.closest("section"), start: "top bottom", end: "bottom top", scrub: true } }
        );
      }

      // One drifting photo per section: the image moves slowly inside its own clipped frame while
      // the section crosses the screen. Scaled 8% so the ±3% travel never shows an edge.
      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((frame) => {
        const img = frame.querySelector("img");
        if (!img) return;
        gsap.fromTo(
          img,
          { yPercent: -3, scale: 1.08 },
          { yPercent: 3, scale: 1.08, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: 0.6 } }
        );
      });

      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      document.fonts?.ready.then(refresh);
      return () => window.removeEventListener("load", refresh);
    });
  });

  return null;
}
