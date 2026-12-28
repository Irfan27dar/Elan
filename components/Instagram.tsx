"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { IG } from "@/lib/content";
type Post = { id: string; src: string; href: string; video: boolean };
// One row of posts that scrolls left and right (swipe, trackpad, or the arrows).
export default function Instagram() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [edge, setEdge] = useState({ start: true, end: false });
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => { fetch("/api/instagram").then(r => r.json()).then(j => setPosts(j.posts)).catch(() => {}); }, []);
  const check = () => { const el = row.current; if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 }); };
  useEffect(() => { check(); window.addEventListener("resize", check); return () => window.removeEventListener("resize", check); }, [posts]);
  const go = (dir: number) => { const el = row.current; if (!el) return;
    const card = el.querySelector<HTMLElement>(".ig-item"); const step = card ? card.offsetWidth + 10 : el.clientWidth * .8;
    el.scrollBy({ left: dir * step * (window.innerWidth > 760 ? 2 : 1), behavior: "smooth" }); };
  const arrow = (dir: number, off: boolean) => (
    <button type="button" aria-label={dir < 0 ? "Previous posts" : "Next posts"} onClick={() => go(dir)} disabled={off}
      className="ig-arrow" style={{ opacity: off ? .3 : 1 }}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2">
        {dir < 0 ? <path d="M10 3 5 8l5 5" /> : <path d="m6 3 5 5-5 5" />}</svg>
    </button>);
  return (
    <section id="instagram" style={{ padding: "18vh 0 14vh" }}>
      <div className="wrap">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", flexWrap: "wrap", gap: 24, marginBottom: 50 }}>
          <div><p className="caps" style={{ color: "var(--sand)", marginBottom: 20 }}>Follow along</p>
            <h2 className="serif" style={{ fontSize: "clamp(40px, 5vw, 84px)" }}><em>@elanbynickelloh</em></h2></div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {arrow(-1, edge.start)}{arrow(1, edge.end)}
            <a href={IG} target="_blank" rel="noreferrer" className="btn caps" style={{ fontSize: 10, marginLeft: 6 }}>Follow on Instagram</a>
          </div>
        </div>
      </div>
      <motion.div ref={row} onScroll={check} className="ig-row" initial="hide" whileInView="show" viewport={{ once: true, amount: .25 }}>
        {posts.map((p, i) => (
          <motion.a key={p.id} href={p.href} target="_blank" rel="noreferrer" variants={{ hide: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 1, delay: Math.min(i, 5) * .08 }}
            className="ig-item" data-cursor="View">
            <img src={p.src} alt="Élan on Instagram" loading="lazy" draggable={false} />
            {p.video && <span className="caps" style={{ position: "absolute", top: 12, right: 12, color: "var(--cream)", fontSize: 9 }}>Reel</span>}
          </motion.a>))}
      </motion.div>
    </section>
  );
}
