"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";

export default function Navbar() {
  // This state tracks exactly which tab your mouse is hovering over
  const [hoveredTab, setHoveredTab] = useState(null);
  const tabs = ["Futures", "Forex", "Crypto"];

  return (
    <nav className="absolute top-0 w-full z-50 pt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        
        {/* LOGO SECTION */}
        <div className="flex-shrink-0 flex items-center">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-brand-light)] to-[var(--color-brand-base)] tracking-tight">
              PFC.
            </span>
          </Link>
        </div>

        {/* THE CENTER FLOATING PILL (Now Animated) */}
        <div className="hidden md:flex items-center bg-neutral-900/60 backdrop-blur-md border border-neutral-800 rounded-full px-2 py-1.5 shadow-lg relative">
          {tabs.map((tab) => (
            <Link
              key={tab}
              href="#"
              onMouseEnter={() => setHoveredTab(tab)}
              onMouseLeave={() => setHoveredTab(null)}
              className="relative px-6 py-2 rounded-full text-sm font-semibold z-10 outline-none"
            >
              {/* Text rendering */}
              <span className={`relative z-20 transition-colors duration-300 ${hoveredTab === tab || (tab === "Futures" && !hoveredTab) ? "text-[var(--color-brand-white)]" : "text-neutral-400"}`}>
                {tab}
              </span>

              {/* The Framer Motion Hover Pill */}
              {hoveredTab === tab && (
                <motion.div
                  layoutId="navbar-hover-pill"
                  className="absolute inset-0 bg-[var(--color-brand-base)]/20 border border-[var(--color-brand-base)]/30 rounded-full z-0"
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* RIGHT AUTH BUTTONS */}
        <div className="flex items-center space-x-6">
          <Link href="#" className="text-sm font-medium text-neutral-400 hover:text-[var(--color-brand-white)] transition-colors">
            Log in
          </Link>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[var(--color-brand-base)] to-[var(--color-brand-light)] text-[#0A0A0A] text-sm font-bold transition-all shadow-[0_0_15px_rgba(143,203,155,0.3)] hover:shadow-[0_0_25px_rgba(143,203,155,0.5)]"
          >
            Sign Up
          </motion.button>
        </div>

      </div>
    </nav>
  );
}