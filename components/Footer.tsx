"use client";

import { useEffect, useRef } from "react";
import { useYear } from "@/lib/client-now";
import { NAV, EMAIL } from "@/lib/data";

export default function Footer({ base = "" }: { base?: string }) {
  const ref = useRef<HTMLElement>(null);
  const year = useYear();

  // Keep --footer-h equal to the real footer height so the last section + footer fill one screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => document.documentElement.style.setProperty("--footer-h", `${el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <footer ref={ref} className="site-footer">
      <div className="footer-inner">
        <a href={`${base}#home`} className="footer-brand" aria-label="Back to top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo.png" alt="Sun Suko Boutique Retreat Bali" width={477} height={162} loading="lazy" />
        </a>
        <nav className="footer-nav" aria-label="Footer">
          {NAV.map((n) => (
            <a key={n.id} href={`${base}#${n.id}`}>{n.label}</a>
          ))}
        </nav>
      </div>
      <div className="footer-base">
        <span>© {year ?? ""} Sun Suko Boutique Retreat, Pemuteran, Bali</span>
        <a href="/terms">Terms &amp; conditions</a>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </div>
    </footer>
  );
}
