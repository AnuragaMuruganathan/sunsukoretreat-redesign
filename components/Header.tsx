"use client";

import { useEffect, useState } from "react";
import { NAV, wa } from "@/lib/data";

export default function Header({ base = "" }: { base?: string }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const ids = ["home", ...NAV.map((n) => n.id)];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a href={`${base}#home`} className="brand" aria-label="Sun Suko Boutique Retreat, back to top" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo.png" alt="Sun Suko Boutique Retreat Bali" width={477} height={162} />
        </a>

        <nav className="main-nav" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.id} href={`${base}#${n.id}`} className={active === n.id ? "is-active" : undefined} aria-current={active === n.id ? "true" : undefined}>
              {n.label}
            </a>
          ))}
        </nav>

        <a className="btn btn-light header-cta" href={wa("Hello Sun Suko, I would like to make a reservation.")} target="_blank" rel="noopener noreferrer">
          Book now
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav aria-label="Mobile">
          {NAV.map((n) => (
            <a key={n.id} href={`${base}#${n.id}`} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
          <a className="btn btn-light" href={wa("Hello Sun Suko, I would like to make a reservation.")} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            Book now
          </a>
        </nav>
      </div>
    </header>
  );
}
