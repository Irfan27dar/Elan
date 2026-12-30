"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "./Reveal";
export default function Statement() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(p, [0, 1], [120, -120]); const y2 = useTransform(p, [0, 1], [40, -220]);
  return (
    <section ref={ref} className="st-sec" style={{ position: "relative", padding: "22vh 0 18vh", overflow: "hidden" }}>
      <div className="wrap st-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr 1fr", alignItems: "center", gap: "4vw" }}>
        <motion.img src="/media/img/space-03.webp" alt="" style={{ y: y1, aspectRatio: "4/5", objectFit: "cover", width: "100%" }} className="st-side" />
        <Reveal>
          <p className="caps" style={{ textAlign: "center", color: "var(--sand)", marginBottom: 28 }}>Élan by Nickelloh</p>
          <h2 className="serif" style={{ fontSize: "clamp(28px, 3.9vw, 64px)", textAlign: "center", whiteSpace: "nowrap" }}>
            Everything you need,<br /><em>under one roof.</em></h2>
          <p style={{ textAlign: "center", maxWidth: 420, margin: "34px auto 0", opacity: .75 }}>
            Hair, nails, makeup, lashes and brows, and a curated rental Look Book. Every appointment tailored. Every detail considered.</p>
        </Reveal>
        <motion.img src="/media/img/work-06.webp" alt="" style={{ y: y2, aspectRatio: "4/5", objectFit: "cover", width: "100%", marginTop: "18vh" }} className="st-side" />
      </div>
    </section>
  );
}
