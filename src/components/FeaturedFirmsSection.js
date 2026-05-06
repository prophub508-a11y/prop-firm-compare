"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

// Helper to generate multi-color fire gradients based on the firm's variant
const getFireColors = (variant) => {
    if (variant === 'burn') {
        return {
            smoke: 'conic-gradient(from 0deg, transparent 40%, #ea580c 80%, transparent 100%)', // Dark orange smoke
            core: 'conic-gradient(from 0deg, transparent 70%, #f97316 85%, #fef08a 100%)' // Bright orange to yellow-hot core
        };
    } else if (variant === 'green') {
        return {
            smoke: 'conic-gradient(from 0deg, transparent 40%, #059669 80%, transparent 100%)', // Deep forest smoke
            core: 'conic-gradient(from 0deg, transparent 70%, #10b981 85%, #a7f3d0 100%)' // Emerald to mint-hot core
        };
    } else {
        return {
            smoke: 'conic-gradient(from 0deg, transparent 40%, #525252 80%, transparent 100%)', // Charcoal smoke
            core: 'conic-gradient(from 0deg, transparent 70%, #a3a3a3 85%, #ffffff 100%)' // Silver to white-hot core
        };
    }
};

export default function FeaturedFirmsSection() {
  const [firms, setFirms] = useState([]);
  const [hoveredIndex, setHoveredIndex] = useState(1); 

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => setFirms(data));
  }, []);

  if (firms.length === 0) return null;

  return (
    <section className="w-full relative pb-40 z-10 bg-transparent -mt-32 md:-mt-[10rem]">
      
      {/* Seamless Architectural Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_20%,transparent_100%)] pointer-events-none z-0"></div>

      {/* Header with Cinematic Gap */}
      <div className="text-center mb-48 relative z-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-3xl md:text-5xl font-medium tracking-tight text-white mb-4"
            style={{ fontFamily: "Georgia, serif" }} 
          >
            Featured Prop Firms
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="text-neutral-500 max-w-2xl mx-auto text-sm md:text-base"
          >
            The world's top-rated futures firms. Evaluated, cross-referenced, and matched instantly.
          </motion.p>
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-6">
          
          {/* Spotlight Deploying on Scroll */}
          <motion.div 
            initial={{ opacity: 0, scaleY: 0 }}
            whileInView={{ opacity: 1, scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }} 
            transition={{ duration: 2.5, ease: [0.22, 1, 0.36, 1] }} 
            className="absolute top-[-150px] left-1/2 -translate-x-1/2 w-[1100px] h-[140%] pointer-events-none z-0 origin-top"
            style={{
              background: "linear-gradient(to bottom, var(--color-brand-base) 0%, transparent 100%)",
              opacity: 0.12, 
              clipPath: "polygon(35% 0, 65% 0, 100% 100%, 0% 100%)", 
              filter: "blur(50px)",
              WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 15%, transparent 100%)",
              maskImage: "linear-gradient(to bottom, transparent 0%, black 15%, transparent 100%)"
            }}
          ></motion.div>

          {/* Stable Overlapping Layout */}
          <div 
              className="flex flex-col md:flex-row items-center justify-center relative z-10 md:-space-x-12" 
              onMouseLeave={() => setHoveredIndex(1)}
          >
            {firms.map((firm, index) => {
                const isHovered = hoveredIndex === index;
                const isGreen = firm.variant === 'green';
                const isBurn = firm.variant === 'burn';

                const fireColors = getFireColors(firm.variant);

                let shadowClasses = "";
                if (isHovered) {
                    if (isGreen) shadowClasses = "shadow-[0_0_60px_rgba(91,146,121,0.25)]";
                    else if (isBurn) shadowClasses = "shadow-[0_0_60px_rgba(249,115,22,0.25)]";
                    else shadowClasses = "shadow-[0_0_50px_rgba(255,255,255,0.05)]";
                }

                return (
                  <motion.div 
                    key={firm.id}
                    onMouseEnter={() => setHoveredIndex(index)}
                    animate={{
                      scale: isHovered ? 1.05 : 0.92,
                      zIndex: isHovered ? 30 : 10,
                      opacity: isHovered ? 1 : 0.45,
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    className={`relative w-full md:w-[420px] rounded-[2rem] flex flex-col cursor-pointer transition-shadow duration-500 ${shadowClasses}`}
                  >
                    
                    {/* --- THE REAL CSS FIRE BORDER --- */}
                    <div className="absolute inset-0 rounded-[2rem] overflow-hidden z-0 pointer-events-none">
                        
                        {/* Layer 1: Ambient Heat / Base Smoke (Slow spin, massive blur) */}
                        <div
                          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250%] h-[250%] blur-[25px] transition-opacity duration-700 animate-[spin_4s_linear_infinite] ${isHovered ? 'opacity-80' : 'opacity-0'}`}
                          style={{ background: fireColors.smoke }}
                        />
                        
                        {/* Layer 2: Flickering Flames (Medium blur, offset spin + pulsing opacity) */}
                        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250%] h-[250%] transition-opacity duration-500 animate-[spin_3s_linear_infinite_reverse] ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                             {/* The pulse creates the flickering fire illusion */}
                             <div 
                                className="w-full h-full blur-[10px] animate-pulse" 
                                style={{ background: fireColors.smoke }} 
                             />
                        </div>

                        {/* Layer 3: White-Hot Core (Fast spin, sharp edge with glowing tip) */}
                        <div
                          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250%] h-[250%] blur-[2px] transition-opacity duration-300 animate-[spin_2s_linear_infinite] ${isHovered ? 'opacity-100' : 'opacity-0'}`}
                          style={{ background: fireColors.core }}
                        />
                    </div>

                    {/* Inner Mask (Hides the center, leaves the glowing edge) */}
                    <div 
                        className={`absolute inset-[2px] rounded-[calc(2rem-2px)] z-0 transition-colors duration-500 ${isHovered ? 'bg-neutral-950/95 backdrop-blur-3xl' : 'bg-neutral-950/85 border border-white/5'}`} 
                    />

                    {/* Card Content */}
                    <div className="relative z-10 p-8 lg:p-10 flex flex-col h-full">
                        <div className="h-6 mb-5 flex justify-center">
                            {firm.status_tag && (
                                <span className={`text-[11px] font-black tracking-widest uppercase transition-colors duration-300 ${isHovered && isGreen ? 'text-[var(--color-brand-light)]' : isHovered && isBurn ? 'text-orange-400' : 'text-neutral-600'}`}>
                                    {firm.status_tag}
                                </span>
                            )}
                        </div>

                        <div className="flex items-center gap-5 mb-10">
                            <div className="w-16 h-16 rounded-2xl bg-neutral-900 border border-white/5 flex items-center justify-center flex-shrink-0 shadow-inner group">
                                <div className={`w-8 h-8 rounded-full transition-all duration-300 ${isHovered && isGreen ? 'bg-[var(--color-brand-base)] shadow-[0_0_15px_var(--color-brand-base)]' : isHovered && isBurn ? 'bg-orange-500 shadow-[0_0_15px_orange]' : 'bg-neutral-700'}`}></div>
                            </div>
                            <div>
                                <h3 className={`text-2xl font-bold tracking-tight transition-colors duration-300 ${isHovered ? 'text-white' : 'text-neutral-400'}`}>
                                    {firm.firm_name}
                                </h3>
                                <p className={`text-sm font-medium mt-1 transition-colors duration-300 ${isHovered && isGreen ? 'text-[var(--color-brand-base)]' : isHovered && isBurn ? 'text-orange-400' : 'text-neutral-600'}`}>
                                    {firm.subtitle}
                                </p>
                            </div>
                        </div>

                        <div className="space-y-6 mb-12">
                            <DataRow icon={<FeeIcon />} label="Challenge Fee" value={firm.challenge_fee} isHovered={isHovered} />
                            <DataRow icon={<SplitIcon />} label="Profit Split" value={firm.payout_split} isHovered={isHovered} />
                            <DataRow icon={<FundingIcon />} label="Max Funding" value={firm.max_funding} isHovered={isHovered} />
                        </div>

                        <div className="mt-auto">
                            <button className={`w-full py-4 rounded-xl text-sm font-semibold transition-all border ${isHovered ? 'bg-white/10 hover:bg-white/15 text-white border-white/10' : 'bg-transparent text-neutral-500 border-white/5'}`}>
                                View Details
                            </button>

                            <div className={`mt-6 flex justify-between items-center p-5 rounded-xl border transition-all duration-300 ${isHovered && isGreen ? 'bg-[var(--color-brand-dark)]/30 border-[var(--color-brand-base)]/40' : isHovered && isBurn ? 'bg-orange-950/40 border-orange-600/40' : 'bg-black/50 border-white/5'}`}>
                                <div>
                                    <div className={`text-xl font-black ${isHovered ? 'text-white' : 'text-neutral-500'}`}>
                                        -{firm.offer_percentage}%
                                    </div>
                                    <div className={`text-[10px] font-bold tracking-widest uppercase mt-1 ${isHovered && isGreen ? 'text-[var(--color-brand-base)]' : isHovered && isBurn ? 'text-orange-500' : 'text-neutral-700'}`}>
                                        Limited Promo
                                    </div>
                                </div>
                                <div className={`px-4 py-2 rounded-md text-xs font-bold tracking-widest bg-neutral-900 border ${isHovered && isGreen ? 'text-[var(--color-brand-light)] border-[var(--color-brand-base)]/40' : isHovered && isBurn ? 'text-orange-400 border-orange-500/40' : 'text-neutral-600 border-white/5'}`}>
                                    {firm.offer_code}
                                </div>
                            </div>
                        </div>
                    </div>
                  </motion.div>
                );
            })}
          </div>
          
      </div>
    </section>
  );
}

function DataRow({ icon, label, value, isHovered }) {
    return (
        <div className="flex items-center justify-between pb-4 border-b border-white/5 group">
            <div className={`flex items-center gap-3 transition-colors ${isHovered ? 'text-neutral-400' : 'text-neutral-600'}`}>
                <span className="opacity-50 group-hover:opacity-100 transition-opacity">{icon}</span>
                <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
            </div>
            <span className={`text-sm font-bold transition-colors ${isHovered ? 'text-white' : 'text-neutral-600'}`}>{value}</span>
        </div>
    );
}

function FeeIcon() { return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9" /></svg>; }
function SplitIcon() { return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75z" /></svg>; }
function FundingIcon() { return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>; }