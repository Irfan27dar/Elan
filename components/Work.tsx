"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { IG } from "@/lib/content";
// Each face appears once; close-up clips sit between the portraits.
const ITEMS: { img?: string; vid?: string }[] = [{ img: "work-01" }, { vid: "work-smoky" }, { img: "work-02" }, { img: "work-07" },
  { img: "work-03" }, { vid: "work-wing" }, { img: "work-04" }, { img: "work-05" }, { img: "work-06" }];
const card = { width: "min(30vw, 430px)", minWidth: 250, flex: "0 0 auto" } as const;
export default function Work() {
  const ref = useRef(null); const track = useRef<HTMLDivElement>(null); const [dist, setDist] = useState(0);
  useEffect(() => {
    const m = () => track.current && setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    m(); window.addEventListener("resize", m); return () => window.removeEventListener("resize", m);
  }, []);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(p, [0.05, 0.95], [0, -dist]);
  return (
    <section id="work" ref={ref} style={{ height: "420vh", position: "relative", background: "var(--oak)", color: "var(--cream)" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div className="wrap" style={{ marginBottom: 46, display: "flex", justifyContent: "space-between", alignItems: "end" }}>
          <h2 className="serif" style={{ fontSize: "clamp(44px, 6vw, 96px)" }}>The <em>work.</em></h2>
          <p className="caps" style={{ color: "var(--greige)", fontSize: 10 }}>Makeup by Élan</p>
        </div>
        <motion.div ref={track} style={{ x, display: "flex", gap: "2.4vw", width: "max-content", padding: "0 6vw" }}>
          {ITEMS.map((it, i) => (
            <motion.figure key={i} initial={{ opacity: 0, rotateY: -18 }} whileInView={{ opacity: 1, rotateY: 0 }} viewport={{ once: true }}
              transition={{ duration: 1.2, delay: i * .06 }} style={{ ...card, perspective: 1000 }}>
              {it.vid
                ? <video src={`/media/video/${it.vid}.mp4`} poster={`/media/video/${it.vid}.jpg`} autoPlay muted loop playsInline preload="metadata"
                    style={{ width: "100%", aspectRatio: "4/5", objectFit: "cover", display: "block", marginTop: i % 2 ? "6vh" : 0 }} />
                : <img src={`/media/img/${it.img}.webp`} alt="Élan makeup look" loading="lazy"
                    style={{ width: "100%", aspectRatio: "4/5", objectFit: "cover", marginTop: i % 2 ? "6vh" : 0 }} />}
            </motion.figure>))}
          <a href={IG} target="_blank" rel="noreferrer" className="work-more" style={{ ...card, aspectRatio: "4/5", marginTop: ITEMS.length % 2 ? "6vh" : 0,
            border: "1px solid rgba(242,238,230,.28)", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",
            textAlign: "center", gap: 22, position: "relative", overflow: "hidden" }}>
            <img src="/media/img/work-01.webp" alt="" aria-hidden style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: .18, filter: "grayscale(.4)" }} />
            <p className="caps" style={{ position: "relative", fontSize: 10, color: "var(--greige)" }}>More looks on Instagram</p>
            <p className="serif" style={{ position: "relative", fontSize: "clamp(34px, 3.4vw, 54px)", lineHeight: 1.05 }}>See <em>more</em><br />of our work</p>
            <span className="work-arrow" style={{ position: "relative", width: 58, height: 58, borderRadius: "50%", border: "1px solid var(--cream)",
              display: "grid", placeItems: "center", fontSize: 20, transition: "all .5s" }}>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
