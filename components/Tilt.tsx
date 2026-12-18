"use client";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
export default function Tilt({ children, max = 8, style, className, onEnter, onLeave }: any) {
  const ref = useRef<HTMLDivElement>(null); const x = useMotionValue(0), y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-.5, .5], [max, -max]), { stiffness: 140, damping: 18 });
  const ry = useSpring(useTransform(x, [-.5, .5], [-max, max]), { stiffness: 140, damping: 18 });
  return (
    <div style={{ perspective: 1100 }}>
      <motion.div ref={ref} className={className} style={{ ...style, rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        onMouseMove={e => { const r = ref.current!.getBoundingClientRect(); x.set((e.clientX - r.left) / r.width - .5); y.set((e.clientY - r.top) / r.height - .5); }}
        onMouseEnter={onEnter} onMouseLeave={() => { x.set(0); y.set(0); onLeave?.(); }}>{children}</motion.div>
    </div>
  );
}
