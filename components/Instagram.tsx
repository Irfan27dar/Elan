"use client";
import Reveal from "./Reveal";
import { IG, EMAIL } from "@/lib/content";
// Social links in one row. To add TikTok, Facebook etc. add a line to SOCIALS with its link and icon.
const icon = (d: string) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} /></svg>);
const SOCIALS: { name: string; href: string; d: string }[] = [
  { name: "Instagram", href: IG,
    d: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5h.01" },
  { name: "Email", href: `mailto:${EMAIL}`, d: "M3 6h18v12H3zM3 6l9 7 9-7" },
];
export default function Instagram() {
  return (
    <section id="instagram" style={{ padding: "16vh 0 14vh" }}>
      <Reveal className="wrap" style={{ textAlign: "center" }}>
        <p className="caps" style={{ color: "var(--sand)", marginBottom: 20 }}>Follow along</p>
        <h2 className="serif" style={{ fontSize: "clamp(40px, 5vw, 84px)" }}><em>@elanbynickelloh</em></h2>
        <div style={{ display: "flex", justifyContent: "center", gap: 14, marginTop: 40, flexWrap: "wrap" }}>
          {SOCIALS.map(s => (
            <a key={s.name} href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
              aria-label={s.name} title={s.name} className="soc">{icon(s.d)}</a>))}
        </div>
      </Reveal>
    </section>
  );
}
