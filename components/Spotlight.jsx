"use client";
import { useState, useEffect } from "react";

export default function Spotlight() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const move = e => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      className="cursor-spotlight"
      style={{ transform: `translate(${pos.x - 160}px, ${pos.y - 160}px)` }}
    />
  );
}