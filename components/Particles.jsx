"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Particles() {
  const [dims, setDims] = useState({ w: 0, h: 0 });

  useEffect(() => {
    // Only runs in browser
    setDims({ w: window.innerWidth, h: window.innerHeight });
  }, []);

  const dots = new Array(20).fill(0);

  if (!dims.w) return null; // prevents SSR crash

  return (
    <div className="pointer-events-none fixed inset-0 z-[5]">
      {dots.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-[4px] h-[4px] rounded-full bg-neon"
          initial={{ x: Math.random() * dims.w, y: dims.h }}
          animate={{ y: -20, opacity: [0, 1, 0] }}
          transition={{
            duration: 3 + Math.random() * 3,
            repeat: Infinity,
            ease: "easeOut",
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
}