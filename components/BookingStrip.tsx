"use client";

import { useState } from "react";
import { useToday } from "@/lib/client-now";
import { wa } from "@/lib/data";

const fmt = (d: string) =>
  d ? new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";

export default function BookingStrip() {
  // Set after mount: the page is prerendered, so a render-time date would be frozen at build time.
  const today = useToday();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      "Hello Sun Suko, I would like to check availability.",
      checkIn && `Check-in: ${fmt(checkIn)}`,
      checkOut && `Check-out: ${fmt(checkOut)}`,
      `Adults: ${adults}`,
      `Children: ${children}`,
    ].filter(Boolean);
    window.open(wa(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <form className="booking" onSubmit={onSubmit} aria-label="Check availability">
      <label className="field">
        <span>Check-in</span>
        <input type="date" name="checkin" autoComplete="off" min={today} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} required />
      </label>
      <label className="field">
        <span>Check-out</span>
        <input type="date" name="checkout" autoComplete="off" min={checkIn || today} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} required />
      </label>
      <label className="field field-s">
        <span>Adults</span>
        <select name="adults" value={adults} onChange={(e) => setAdults(e.target.value)}>
          {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>
      <label className="field field-s">
        <span>Children</span>
        <select name="children" value={children} onChange={(e) => setChildren(e.target.value)}>
          {Array.from({ length: 7 }, (_, i) => i).map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>
      <button type="submit" className="btn btn-dark booking-go">Check availability</button>
    </form>
  );
}
