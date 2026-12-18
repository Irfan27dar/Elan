"use client";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { useScroll, useMotionValueEvent, motion, useTransform } from "framer-motion";
import { SPACE } from "@/lib/content";
const Ring = dynamic(() => import("./SpaceRing"), { ssr: false });
export default function Space() {
  const ref = useRef<HTMLDivElement>(null); const prog = useRef(0); const [idx, setIdx] = useState(0);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(p, "change", v => { prog.current = v; setIdx(Math.min(SPACE.length - 1, Math.max(0, Math.round(v * (SPACE.length - 1))))); });
  const titleO = useTransform(p, [0, 0.08], [1, 0.0]);
  return (
    <section id="space" ref={ref} style={{ height: "420vh", position: "relative", background: "var(--bone)" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }} className="grain">
        <Ring prog={prog} />
        <motion.div style={{ opacity: titleO, position: "absolute", top: "12vh", left: 0, right: 0, textAlign: "center", pointerEvents: "none" }}>
          <p className="caps" style={{ color: "var(--sand)" }}>The space</p>
        </motion.div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: "7vh", textAlign: "center", pointerEvents: "none" }}>
          <p className="caps" style={{ color: "var(--sand)", marginBottom: 14 }}>{String(idx + 1).padStart(2, "0")} / {String(SPACE.length).padStart(2, "0")}</p>
          <motion.h3 key={idx} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}
            className="serif" style={{ fontSize: "clamp(34px, 4.4vw, 68px)", fontStyle: "italic" }}>{SPACE[idx][0]}</motion.h3>
        </div>
        <p className="caps" style={{ position: "absolute", top: "12vh", right: 24, writingMode: "vertical-rl", opacity: .45, fontSize: 9.5 }}>Churchill Towers · Dubai</p>
      </div>
    </section>
  );
}
