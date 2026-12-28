"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export function Spotlight() {
  const [pos, setPos] = useState({ x: -1000, y: -1000 });
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      {/* Cursor-following radial spotlight (Brittany Chiang inspired) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 transition duration-300"
        style={{
          background: `radial-gradient(650px at ${pos.x}px ${pos.y}px, rgba(29, 78, 216, 0.14), transparent 80%)`,
        }}
      />

      {/* Minimalist top scroll progress */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-teal-300/80"
      />
    </>
  );
}
