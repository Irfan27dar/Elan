"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
const N = 6;
function Card({ i, p }: { i: number; p: MotionValue<number> }) {
  const s = i / N, e = (i + 1) / N;
  const y = useTransform(p, [s - 1 / N, s], ["110%", "0%"]);
  const rot = useTransform(p, [s - 1 / N, s, e], [14, 0, -3]);
  const sc = useTransform(p, [s, e + 1 / N], [1, 0.9]);
  const br = useTransform(p, [s, e + 1 / N], [1, 0.75]);
  const filter = useTransform(br, v => `brightness(${v})`);
  return (
    <motion.img src={`/media/img/look-0${i + 1}.webp`} alt="Élan Look Book" style={{ y: i === 0 ? 0 : y, rotateX: i === 0 ? 0 : rot, scale: sc, filter,
      position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", transformOrigin: "50% 0%",
      boxShadow: "0 -30px 60px -30px rgba(30,28,23,.5)" }} />
  );
}
export default function LookBook() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <section id="lookbook" ref={ref} style={{ height: `${N * 45 + 60}vh`, position: "relative" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", display: "grid", gridTemplateColumns: "1fr 1fr", alignItems: "center" }} className="lb">
        <div className="wrap" style={{ paddingLeft: "6vw" }}>
          <p className="caps" style={{ color: "var(--sand)", marginBottom: 24 }}>The Look Book</p>
          <h2 className="serif" style={{ fontSize: "clamp(44px, 6vw, 100px)" }}>The final<br /><em>touch.</em></h2>
          <p style={{ maxWidth: 340, marginTop: 30, opacity: .75 }}>Occasion wear to rent, chosen to finish your look. Hair, makeup and outfit, all in one visit.</p>
          <a href="#visit" className="btn caps" style={{ fontSize: 10, marginTop: 40 }}>Reserve a fitting</a>
        </div>
        <div style={{ position: "relative", height: "100vh", overflow: "hidden", perspective: 1600 }}>
          {Array.from({ length: N }, (_, i) => <Card key={i} i={i} p={p} />)}
        </div>
      </div>
    </section>
  );
}
