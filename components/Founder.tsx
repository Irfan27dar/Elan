"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "./Reveal";
export default function Founder() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(p, [0, 1], ["-4%", "4%"]); const clip = useTransform(p, [0.05, 0.4], ["inset(18% 14% 18% 14%)", "inset(0% 0% 0% 0%)"]);
  return (
    <section id="founder" ref={ref} style={{ padding: "18vh 0", background: "var(--bone)" }}>
      <div className="wrap fd" style={{ display: "grid", gridTemplateColumns: "1.05fr 1fr", gap: "7vw", alignItems: "center" }}>
        <motion.div style={{ clipPath: clip, overflow: "hidden", aspectRatio: "4/5" }}>
          <motion.video src="/media/video/story-braids.mp4" poster="/media/video/story-braids.jpg" autoPlay muted loop playsInline preload="metadata"
            aria-label="Hands braiding textured hair" style={{ y, scale: 1.09, width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </motion.div>
        <Reveal>
          <img src="/brand/monogram-oak.png" alt="" style={{ width: 54, opacity: .85, marginBottom: 40 }} />
          <blockquote className="serif" style={{ fontSize: "clamp(32px, 3.6vw, 58px)", fontStyle: "italic" }}>
            “Élan began with personal experience rather than a business plan.”</blockquote>
          <p className="caps" style={{ marginTop: 40 }}>Nickelloh</p>
          <p style={{ opacity: .6, marginTop: 6 }}>Founder, Élan by Nickelloh</p>
        </Reveal>
      </div>
    </section>
  );
}
