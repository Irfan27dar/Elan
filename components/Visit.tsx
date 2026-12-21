"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { EMAIL } from "@/lib/content";
export default function Visit() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(p, [0, 1], ["-12%", "12%"]); const s = useTransform(p, [0, 0.5], [1.25, 1.05]);
  return (
    <section id="visit" ref={ref} style={{ position: "relative", minHeight: "110vh", overflow: "hidden", color: "var(--cream)", display: "grid", placeItems: "center" }}>
      <motion.video autoPlay muted loop playsInline src="/media/video/loop-space.mp4" poster="/media/img/space-wide-06.webp"
        style={{ y, scale: s, position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(30,28,23,.48)" }} />
      <div style={{ position: "relative", textAlign: "center", padding: "0 24px" }}>
        <p className="caps" style={{ marginBottom: 26, opacity: .85 }}>Visit Élan</p>
        <h2 className="serif" style={{ fontSize: "clamp(48px, 7.5vw, 128px)" }}>Make time<br /><em>for you.</em></h2>
        <div className="caps" style={{ display: "flex", gap: "5vw", justifyContent: "center", flexWrap: "wrap", marginTop: 54, fontSize: 10, lineHeight: 2.2, opacity: .9 }}>
          <p>Churchill Towers<br />Business Bay, Dubai</p>
          <p>Mon – Fri · 9am – 7pm<br />Sat – Sun · 10am – 5pm</p>
          <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a><br /><a href="https://www.instagram.com/elanbynickelloh/" target="_blank">@elanbynickelloh</a></p>
        </div>
        <a href={`mailto:${EMAIL}?subject=Booking%20enquiry`} className="btn light caps" style={{ marginTop: 50, fontSize: 10.5 }}>Book your visit</a>
      </div>
    </section>
  );
}
