"use client";
import Reveal from "./Reveal";
const N = 6;
export default function LookBook() {
  return (
    <section id="lookbook" style={{ padding: "16vh 0" }}>
      <div className="wrap">
        <Reveal style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 30, marginBottom: 60, flexWrap: "wrap" }}>
          <div>
            <p className="caps" style={{ color: "var(--sand)", marginBottom: 20 }}>The Look Book</p>
            <h2 className="serif" style={{ fontSize: "clamp(44px, 6vw, 96px)" }}>The final <em>touch.</em></h2>
          </div>
          <div style={{ maxWidth: 340 }}>
            <p style={{ opacity: .75 }}>Occasion wear to rent, chosen to finish your look. Hair, makeup and outfit, all in one visit.</p>
            <a href="#visit" className="btn caps" style={{ fontSize: 10, marginTop: 28, display: "inline-block" }}>Reserve a fitting</a>
          </div>
        </Reveal>
      </div>
      <Reveal y={50} className="ig-row mk-row">
        {Array.from({ length: N }, (_, i) => (
          <div key={i} className="ig-item mk-item">
            <img src={`/media/img/look-0${i + 1}.webp`} alt="Élan Look Book" loading="lazy" draggable={false} />
          </div>))}
      </Reveal>
    </section>
  );
}
