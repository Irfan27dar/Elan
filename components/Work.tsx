"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
const LOOKS = [1, 2, 3, 4, 5, 6];
export default function Work() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(p, [0, 1], ["4vw", "-62%"]);
  return (
    <section id="work" ref={ref} style={{ height: "300vh", position: "relative", background: "var(--oak)", color: "var(--cream)" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div className="wrap" style={{ marginBottom: 46, display: "flex", justifyContent: "space-between", alignItems: "end" }}>
          <h2 className="serif" style={{ fontSize: "clamp(44px, 6vw, 96px)" }}>The <em>work.</em></h2>
          <p className="caps" style={{ color: "var(--greige)", fontSize: 10 }}>Makeup by Élan</p>
        </div>
        <motion.div style={{ x, display: "flex", gap: "2.4vw", width: "max-content", paddingRight: "8vw" }}>
          {LOOKS.map((n, i) => (
            <motion.figure key={n} initial={{ opacity: 0, rotateY: -18 }} whileInView={{ opacity: 1, rotateY: 0 }} viewport={{ once: true }}
              transition={{ duration: 1.2, delay: i * .06 }} style={{ width: "min(30vw, 430px)", minWidth: 250, perspective: 1000 }}>
              <img src={`/media/img/work-0${n}.webp`} alt="Élan makeup look" loading="lazy"
                style={{ width: "100%", aspectRatio: "4/5", objectFit: "cover", marginTop: i % 2 ? "6vh" : 0 }} />
            </motion.figure>))}
        </motion.div>
      </div>
    </section>
  );
}
