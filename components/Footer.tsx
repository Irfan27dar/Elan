import { EMAIL, IG } from "@/lib/content";
export default function Footer() {
  return (
    <footer style={{ background: "var(--oak)", color: "var(--cream)", padding: "14vh 0 40px" }}>
      <div className="wrap" style={{ textAlign: "center" }}>
        <img src="/brand/lockup-cream.png" alt="Élan by Nickelloh" style={{ width: 220, margin: "0 auto" }} />
        <p className="serif" style={{ fontStyle: "italic", fontSize: 24, marginTop: 30, opacity: .85 }}>Opulence. Indulgence. Elegance.</p>
        <div className="caps" style={{ display: "flex", gap: 30, justifyContent: "center", flexWrap: "wrap", marginTop: 60, fontSize: 10, opacity: .8 }}>
          <a href="#space">The Space</a><a href="#services">Services</a><a href="#lookbook">Look Book</a><a href="#visit">Visit</a>
          <a href={IG} target="_blank" rel="noreferrer">Instagram</a><a href={`mailto:${EMAIL}`}>Email</a>
        </div>
        <p style={{ marginTop: 70, fontSize: 12, opacity: .5 }}>© 2026 Élan by Nickelloh. All rights reserved.</p>
      </div>
    </footer>
  );
}
