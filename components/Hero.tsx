"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const scale = useTransform(p, [0, 1], [1, 0.78]);
  const rotX = useTransform(p, [0, 1], [0, 14]);
  const radius = useTransform(p, [0, 0.6], [0, 28]);
  const y = useTransform(p, [0, 1], [0, -40]);
  const textO = useTransform(p, [0, 0.35], [1, 0]);
  const textY = useTransform(p, [0, 0.35], [0, -80]);
  const tag = useTransform(p, [0.45, 0.85], [0, 1]);
  return (
    <section id="top" ref={ref} style={{ height: "210vh", position: "relative", background: "var(--cream)" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", perspective: 1400, overflow: "hidden" }}>
        <motion.div style={{ position: "absolute", inset: 0, scale, rotateX: rotX, y, borderRadius: radius, overflow: "hidden",
          transformOrigin: "50% 100%", boxShadow: "0 60px 120px -40px rgba(45,43,35,.45)" }}>
          <video autoPlay muted loop playsInline preload="auto" poster="/media/video/hero-desktop.jpg"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}>
            <source src="/media/video/hero-mobile.mp4" type="video/mp4" media="(max-aspect-ratio: 4/5)" />
            <source src="/media/video/hero-desktop.mp4" type="video/mp4" />
          </video>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 55%, rgba(30,28,23,.08), rgba(30,28,23,.42))" }} />
          <motion.div style={{ opacity: textO, y: textY, position: "absolute", inset: 0, display: "grid", placeItems: "center", color: "var(--cream)", textAlign: "center" }}>
            <div>
              <motion.img src="/brand/lockup-cream.png" alt="Élan by Nickelloh" initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 2, ease: [0.2, 0.7, 0.1, 1], delay: .2 }}
                style={{ width: "min(380px, 62vw)", margin: "0 auto" }} />
              <motion.p className="caps" initial={{ opacity: 0 }} animate={{ opacity: .9 }} transition={{ delay: 1.4, duration: 1.4 }}
                style={{ marginTop: 34, fontSize: 10.5 }}>Luxury hair & beauty · Dubai</motion.p>
            </div>
          </motion.div>
          <motion.div className="caps" initial={{ opacity: 0 }} animate={{ opacity: .75 }} transition={{ delay: 2.2 }}
            style={{ position: "absolute", bottom: 30, left: 0, right: 0, textAlign: "center", color: "var(--cream)", fontSize: 9.5 }}>
            Scroll
            <span style={{ display: "block", width: 1, height: 36, margin: "12px auto 0", background: "currentColor", opacity: .6 }} />
          </motion.div>
        </motion.div>
        <motion.p className="serif" style={{ opacity: tag, position: "absolute", left: 0, right: 0, bottom: "5vh", textAlign: "center",
          fontSize: "clamp(22px, 2.6vw, 40px)", fontStyle: "italic", color: "var(--oak)" }}>Where elegance meets extravagance.</motion.p>
      </div>
    </section>
  );
}
