"use client";
import { useEffect, useRef } from "react";
// A small dot sits on the pointer, a thin ring drifts behind it. The ring opens over links,
// and turns into a Cream disc with a word over anything marked data-cursor="View".
// Mouse only: touch screens and people who ask for less motion keep the normal cursor.
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null), ring = useRef<HTMLDivElement>(null), label = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const d = dot.current!, r = ring.current!, root = document.documentElement;
    let x = 0, y = 0, rx = 0, ry = 0, id = 0, last = 0, seen = false;
    const look = () => {
      const el = document.elementFromPoint(x, y);
      const word = el?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor;
      if (word) label.current!.textContent = word;
      const state = word ? "word" : el?.closest("a, button") ? "link" : "";
      r.dataset.state = state; d.dataset.state = state;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX; y = e.clientY;
      if (!seen) { seen = true; rx = x; ry = y; root.classList.add("has-cursor"); }
      root.classList.remove("cursor-away"); look();
    };
    const scroll = () => { if (seen) look(); };   // the page moves under a still mouse
    const away = () => root.classList.add("cursor-away");
    const down = () => { r.dataset.down = "1"; }, up = () => { delete r.dataset.down; };
    const tick = (t: number) => {
      const k = 1 - Math.exp(-Math.min(t - last, 50) / 85); last = t;   // same drift at 60 and 120 Hz
      rx += (x - rx) * k; ry += (y - ry) * k;
      d.style.transform = `translate3d(${x}px,${y}px,0)`; r.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    addEventListener("pointermove", move, { passive: true }); addEventListener("scroll", scroll, { passive: true });
    addEventListener("pointerdown", down); addEventListener("pointerup", up); root.addEventListener("pointerleave", away);
    return () => {
      cancelAnimationFrame(id); root.classList.remove("has-cursor", "cursor-away");
      removeEventListener("pointermove", move); removeEventListener("scroll", scroll);
      removeEventListener("pointerdown", down); removeEventListener("pointerup", up); root.removeEventListener("pointerleave", away);
    };
  }, []);
  return <>
    <div ref={ring} className="cur cur-ring" aria-hidden><i><span ref={label} className="caps" /></i></div>
    <div ref={dot} className="cur cur-dot" aria-hidden><i /></div>
  </>;
}
