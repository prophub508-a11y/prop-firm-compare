"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function LiveStatusCard() {
  const [today, setToday] = useState("");

  useEffect(() => {
    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
    setToday(formattedDate);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex justify-center w-full mb-6 z-20 relative"
    >
      <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-neutral-900/60 backdrop-blur-sm border border-neutral-800 shadow-md relative overflow-hidden group cursor-default">
        
        {/* Subtle Internal Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-brand-base)_0%,_transparent_70%)] blur-[20px] opacity-10 rounded-full pointer-events-none"></div>

        {/* Shrunk Glowing Dot */}
        <div className="relative flex h-2 w-2 items-center justify-center">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-brand-light)] opacity-60"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[var(--color-brand-base)] shadow-[0_0_8px_rgba(91,146,121,0.8)]"></span>
        </div>

        {/* Tighter, Smaller Text */}
        <p className="text-xs font-medium tracking-wide text-neutral-300 z-10">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-brand-light)] to-[var(--color-brand-base)] font-bold">
            Live
          </span>
          {" "}propfirm data updated as of {today}
        </p>

      </div>
    </motion.div>
  );
}