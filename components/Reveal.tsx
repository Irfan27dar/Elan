"use client";
import { motion } from "framer-motion";
export default function Reveal({ children, delay = 0, y = 40, className, style }: any) {
  return (
    <motion.div className={className} style={style} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 1.2, delay, ease: [0.2, 0.7, 0.1, 1] }}>
      {children}
    </motion.div>
  );
}
