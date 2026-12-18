"use client";
import { useEffect } from "react";
import Lenis from "lenis";
export default function Smooth({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 });
    (window as any).__lenis = l;
    let id = 0; const raf = (t: number) => { l.raf(t); id = requestAnimationFrame(raf); }; id = requestAnimationFrame(raf);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a[href^='#']") as HTMLAnchorElement | null;
      if (a) { e.preventDefault(); l.scrollTo(a.getAttribute("href")!, { offset: -10, duration: 1.6 }); }
    };
    document.addEventListener("click", onClick);
    return () => { cancelAnimationFrame(id); l.destroy(); document.removeEventListener("click", onClick); };
  }, []);
  return <>{children}</>;
}
