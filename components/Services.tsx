"use client";
import { useRef } from "react";
import { SERVICES } from "@/lib/content";
import Tilt from "./Tilt";
import Reveal from "./Reveal";
function Card({ s, i }: any) {
  const v = useRef<HTMLVideoElement>(null);
  return (
    <Reveal delay={i * 0.08} y={60}>
      <Tilt onEnter={() => v.current?.play()} onLeave={() => v.current?.pause()} style={{ position: "relative", aspectRatio: "2/3", overflow: "hidden", cursor: "pointer" }}>
        <video ref={v} muted loop playsInline preload="metadata" poster={`/media/video/loop-${s.v}.jpg`} src={`/media/video/loop-${s.v}.mp4`}
          className="svc-v" style={{ width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.04)", transition: "transform 1.4s cubic-bezier(.2,.7,.1,1)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent 45%, rgba(30,28,23,.7))" }} />
        <div style={{ position: "absolute", left: 22, right: 22, bottom: 22, color: "var(--cream)", transform: "translateZ(40px)" }}>
          <p className="caps" style={{ fontSize: 9.5, opacity: .8 }}>{s.n}</p>
          <h3 className="serif" style={{ fontSize: 36, marginTop: 6 }}>{s.t}</h3>
          <p style={{ fontSize: 13, opacity: .82, marginTop: 6 }}>{s.s}</p>
        </div>
      </Tilt>
    </Reveal>
  );
}
export default function Services() {
  return (
    <section id="services" style={{ padding: "20vh 0 16vh" }}>
      <div className="wrap">
        <Reveal style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 30, marginBottom: 60, flexWrap: "wrap" }}>
          <div><p className="caps" style={{ color: "var(--sand)", marginBottom: 20 }}>Services</p>
            <h2 className="serif" style={{ fontSize: "clamp(44px, 6vw, 96px)" }}>Designed <em>around you.</em></h2></div>
          <a href="#visit" className="btn caps" style={{ fontSize: 10 }}>Book a consultation</a>
        </Reveal>
        <div className="svc-grid" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16 }}>
          {SERVICES.map((s, i) => <Card key={s.v} s={s} i={i} />)}
        </div>
        <Reveal style={{ marginTop: 110, marginBottom: 30 }}>
          <p className="caps" style={{ color: "var(--sand)" }}>The finished look</p>
        </Reveal>
      </div>
      <Reveal y={50} className="ig-row mk-row">
        {[1, 2, 3, 4, 5, 6].map(n => (
          <div key={n} className="ig-item mk-item">
            <img src={`/media/img/makeup-0${n}.webp`} alt="Makeup by Élan" loading="lazy" draggable={false} />
          </div>))}
      </Reveal>
    </section>
  );
}
