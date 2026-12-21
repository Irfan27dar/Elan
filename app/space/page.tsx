import type { Metadata } from "next";
import Smooth from "@/components/Smooth";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";
import { SPACE } from "@/lib/content";
export const metadata: Metadata = { title: "The Space | Élan by Nickelloh, Business Bay, Dubai" };
const ROOMS = SPACE.filter(([t]) => t !== "Café bar");
export default function SpacePage() {
  return (
    <Smooth>
      <Nav home={false} />
      <main style={{ background: "var(--bone)" }}>
        <section style={{ padding: "22vh 0 10vh", textAlign: "center" }}>
          <div className="wrap">
            <p className="caps" style={{ color: "var(--sand)", marginBottom: 24 }}>The Space</p>
            <h1 className="serif" style={{ fontSize: "clamp(48px, 7vw, 116px)" }}>A calm place<br /><em>to slow down.</em></h1>
            <p className="caps" style={{ marginTop: 34, fontSize: 10, opacity: .6 }}>Churchill Towers · Business Bay · Dubai</p>
          </div>
        </section>
        <section className="wrap sp-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "3vw", paddingBottom: "14vh" }}>
          {ROOMS.map(([t, img], i) => (
            <Reveal key={img}>
              <figure style={{ marginTop: i % 2 ? "12vh" : 0 }}>
                <img src={`/media/img/${img}.webp`} alt={`${t} at Élan`} loading="lazy" style={{ width: "100%", aspectRatio: "4/5", objectFit: "cover" }} />
                <figcaption className="caps" style={{ marginTop: 18, fontSize: 10, opacity: .7 }}>{t}</figcaption>
              </figure>
            </Reveal>))}
        </section>
        <section id="cafe" style={{ background: "var(--oak)", color: "var(--cream)", padding: "16vh 0" }}>
          <div className="wrap fd" style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: "6vw", alignItems: "center" }}>
            <img src="/media/img/space-08.webp" alt="The café bar at Élan" loading="lazy" style={{ width: "100%", aspectRatio: "4/5", objectFit: "cover" }} />
            <Reveal>
              <p className="caps" style={{ color: "var(--greige)", marginBottom: 24 }}>The Café Bar</p>
              <h2 className="serif" style={{ fontSize: "clamp(40px, 5vw, 84px)" }}>Coffee, tea<br /><em>and a pause.</em></h2>
              <p style={{ maxWidth: 380, marginTop: 30, opacity: .75 }}>Settle in before your appointment or stay a little longer after. Something warm, something sweet, all part of the visit.</p>
            </Reveal>
          </div>
        </section>
        <Visit />
      </main>
      <Footer home={false} />
      <Cursor />
    </Smooth>
  );
}
