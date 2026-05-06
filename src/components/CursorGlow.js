"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CursorGlow() {
  const [mousePosition, setMousePosition] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, []);

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 w-96 h-96 rounded-full opacity-20 blur-[100px] z-0"
      style={{
        background: "radial-gradient(circle, var(--color-brand-light) 0%, transparent 70%)",
      }}
      animate={{
        x: mousePosition.x - 192, // Offsets the 384px width to center on cursor
        y: mousePosition.y - 192,
      }}
      transition={{ type: "tween", ease: "backOut", duration: 0.5 }} // Smooth trailing effect
    />
  );
}