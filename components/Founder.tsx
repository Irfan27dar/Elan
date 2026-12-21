import Reveal from "./Reveal";
// Client (21 Dec 2026): just a headshot and a short summary. Waiting on the founder's chosen photo:
// drop it at public/media/img/founder-headshot.webp and set HEADSHOT below.
const HEADSHOT: string | null = null;
export default function Founder() {
  return (
    <section id="founder" style={{ padding: "16vh 0", background: "var(--bone)" }}>
      <div className="wrap fd" style={{ display: "grid", gridTemplateColumns: "minmax(0, 420px) minmax(0, 560px)", gap: "7vw", alignItems: "center", justifyContent: "center" }}>
        <Reveal>
          {HEADSHOT
            ? <img src={HEADSHOT} alt="Nickelloh, founder of Élan" style={{ width: "100%", aspectRatio: "4/5", objectFit: "cover" }} />
            : <div aria-hidden style={{ width: "100%", aspectRatio: "4/5", background: "var(--greige)", display: "grid", placeItems: "center" }}>
                <img src="/brand/monogram-oak.png" alt="" style={{ width: "32%", opacity: .35 }} /></div>}
        </Reveal>
        <Reveal>
          <p className="caps" style={{ color: "var(--sand)", marginBottom: 24 }}>The Founder</p>
          <h2 className="serif" style={{ fontSize: "clamp(40px, 4.6vw, 76px)" }}>Nickelloh</h2>
          <p style={{ marginTop: 28, maxWidth: 460, opacity: .78 }}>
            Élan began with personal experience rather than a business plan. Nickelloh built the salon she could never find in Dubai:
            a calm space where textured hair is understood and every visit feels like an occasion.</p>
        </Reveal>
      </div>
    </section>
  );
}
