"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { IG } from "@/lib/content";
type Post = { id: string; src: string; href: string; video: boolean };
export default function Instagram() {
  const [posts, setPosts] = useState<Post[]>([]);
  useEffect(() => { fetch("/api/instagram").then(r => r.json()).then(j => setPosts(j.posts)).catch(() => {}); }, []);
  return (
    <section id="instagram" style={{ padding: "18vh 0 14vh" }}>
      <div className="wrap">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", flexWrap: "wrap", gap: 24, marginBottom: 50 }}>
          <div><p className="caps" style={{ color: "var(--sand)", marginBottom: 20 }}>Follow along</p>
            <h2 className="serif" style={{ fontSize: "clamp(40px, 5vw, 84px)" }}><em>@elanbynickelloh</em></h2></div>
          <a href={IG} target="_blank" rel="noreferrer" className="btn caps" style={{ fontSize: 10 }}>Follow on Instagram</a>
        </div>
        <div className="ig" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
          {posts.map((p, i) => (
            <motion.a key={p.id} href={p.href} target="_blank" rel="noreferrer" initial={{ opacity: 0, y: 40, rotateX: 18 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: (i % 4) * .08 }}
              style={{ position: "relative", aspectRatio: "4/5", overflow: "hidden", display: "block", perspective: 800 }} className="ig-item" data-cursor="View">
              <img src={p.src} alt="Élan on Instagram" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 1.2s cubic-bezier(.2,.7,.1,1)" }} />
              {p.video && <span className="caps" style={{ position: "absolute", top: 12, right: 12, color: "var(--cream)", fontSize: 9 }}>Reel</span>}
            </motion.a>))}
        </div>
      </div>
    </section>
  );
}
