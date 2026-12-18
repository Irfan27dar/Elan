"use client";
import { useEffect, useState } from "react";
const LINKS = [["The Space", "#space"], ["Services", "#services"], ["The Work", "#work"], ["Look Book", "#lookbook"], ["Founder", "#founder"], ["Visit", "#visit"]];
export default function Nav() {
  const [solid, setSolid] = useState(false); const [open, setOpen] = useState(false);
  useEffect(() => { const f = () => setSolid(scrollY > innerHeight * 0.85); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  return (
    <header style={{ position: "fixed", inset: "0 0 auto 0", zIndex: 50, color: "var(--cream)", transition: "background .6s, backdrop-filter .6s",
      background: solid || open ? "rgba(45,43,35,.92)" : "linear-gradient(rgba(30,28,23,.35),transparent)", backdropFilter: solid ? "blur(10px)" : "none" }}>
      <div className="wrap" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 78 }}>
        <a href="#top" aria-label="Élan by Nickelloh"><img src="/brand/wordmark-cream.png" alt="Élan" style={{ height: 22, width: "auto" }} /></a>
        <nav className="caps nav-links" style={{ display: "flex", gap: 34, fontSize: 10.5 }}>
          {LINKS.map(([t, h]) => <a key={h} href={h} style={{ opacity: .85 }}>{t}</a>)}
        </nav>
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <a href="#visit" className="btn light caps" style={{ padding: "11px 22px", fontSize: 10 }}>Book now</a>
          <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)} style={{ display: "none", background: "none", border: 0, color: "inherit", width: 32, height: 20, position: "relative" }}>
            <span style={{ position: "absolute", left: 0, right: 0, top: 5, height: 1, background: "currentColor" }} />
            <span style={{ position: "absolute", left: 8, right: 0, top: 13, height: 1, background: "currentColor" }} />
          </button>
        </div>
      </div>
      {open && <nav className="caps" style={{ display: "grid", gap: 22, padding: "10px 24px 34px" }}>
        {LINKS.map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}</nav>}
    </header>
  );
}
