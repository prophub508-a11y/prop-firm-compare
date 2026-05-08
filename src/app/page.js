"use client";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import AiChatbot from "../components/AiChatbot";
import CursorGlow from "../components/CursorGlow";
import LiveStatusCard from "../components/LiveStatusCard";
import FeaturedFirmsSection from "../components/FeaturedFirmsSection";
import InteractiveWarpGrid from "../components/InteractiveWarpGrid";
import ChallengesTable from "../components/ChallengesTable";
import AdminSyncButton from "../components/AdminSyncButton"; // <-- Imported the new scraper button

const ParticlesBackground = dynamic(() => import("../components/ParticlesBackground"), {
  ssr: false,
});

const suggestions = [
  "Which $50K firms have zero consistency rules?",
  "Firms that allow Quantower for NQ futures",
  "Highest actual payout splits for instant funding"
];

// --- HERO ANIMATION VARIANTS ---
const mainContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const mainItemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 400, damping: 30 },
  },
};

// --- NEW SCROLL ANIMATION VARIANTS (APPLE-STYLE EASING) ---
const scrollContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
};

const scrollItemVariants = {
  hidden: { y: 40, opacity: 0, scale: 0.98 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
  }
};

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-start p-6 font-sans overflow-x-hidden bg-[#050505] selection:bg-[#f97316]/40 selection:text-white">
      
      {/* Background Layers */}
      <ParticlesBackground />
      <CursorGlow />
      <InteractiveWarpGrid /> 
      
      {/* --- WARM AMBIENT LIGHTING --- */}
      {/* Top Center Hero Glow */}
      <div className="absolute top-[30vh] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[900px] h-[300px] md:h-[400px] bg-[radial-gradient(ellipse_at_center,_rgba(249,115,22,0.25)_0%,_transparent_70%)] blur-[100px] opacity-90 rounded-[100%] pointer-events-none -z-10 animate-pulse"></div>
      
      {/* Bottom Massive Horizon Glow */}
      <div className="fixed bottom-0 left-0 w-full h-[50vh] bg-[radial-gradient(ellipse_at_bottom,_rgba(234,88,12,0.20)_0%,_transparent_80%)] blur-[120px] pointer-events-none -z-10"></div>

      {/* --- HERO & OMNIBOX --- */}
      <motion.div 
          className="max-w-4xl w-full mx-auto relative z-10 flex flex-col items-center text-center pt-[20vh] min-h-screen pb-32"
          initial="hidden"
          animate="visible"
          variants={mainContainerVariants}
      >
        <motion.div variants={mainItemVariants}>
            <LiveStatusCard />
        </motion.div>

        {/* --- SURGICAL EDIT: REMOVED GEORGIA FONT, ADDED FONT-SANS & EXTRABOLD --- */}
        <motion.h1 
          variants={mainItemVariants}
          className="text-4xl md:text-[3.25rem] font-sans font-extrabold tracking-tight text-white mb-5 leading-tight drop-shadow-md"
        >
          Stop trading blind. Find the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f97316] to-[#fb923c] font-black">exact firm</span> built for your strategy.
        </motion.h1>
        
        <motion.p 
          variants={mainItemVariants}
          className="text-sm md:text-base text-neutral-300 mb-10 max-w-xl leading-relaxed"
        >
          Bypass the marketing fluff. Instantly cross-reference hidden rules, compare true payout splits, and let AI match you with the capital you need to scale.
        </motion.p>

        <motion.div variants={mainItemVariants} className="w-full relative">
            <AiChatbot />
        </motion.div>

        {/* --- SURGICAL EDIT: ADDED mb-20 FOR SPACING --- */}
        <motion.div 
          variants={mainItemVariants}
          className="flex flex-wrap justify-center gap-3 mt-8 mb-20 px-4"
        >
          {suggestions.map((text, i) => (
            <button 
                key={i} 
                className="px-6 py-2.5 text-xs md:text-sm font-semibold text-[#f97316] bg-transparent border border-[#f97316]/80 rounded-full hover:bg-[#f97316]/10 hover:border-[#f97316] hover:scale-105 transition-all cursor-pointer shadow-[0_4px_15px_rgba(249,115,22,0.15)] hover:shadow-[0_6px_25px_rgba(249,115,22,0.3)]"
            >
              {text}
            </button>
          ))}
        </motion.div>
      </motion.div>

      {/* --- FEATURED FIRMS --- */}
      {/* --- SURGICAL EDIT: ADDED mt-16 mb-12 FOR SPACING --- */}
      <div className="relative z-10 w-full mt-16 mb-12">
        <FeaturedFirmsSection />
      </div>

      {/* --- CHALLENGES DATA TABLE --- */}
      <div className="relative z-10 w-full pb-20">
        <ChallengesTable />
      </div>

      {/* ========================================= */}
      {/* ANIMATED WARM GLASSMORPHIC SECTIONS BELOW */}
      {/* ========================================= */}

      {/* --- SEO & FEATURES SECTION --- */}
      <motion.section 
        className="relative z-10 w-full py-32"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={scrollContainerVariants}
      >
        <div className="max-w-7xl mx-auto px-6 relative">
          
          <motion.div variants={scrollItemVariants} className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight drop-shadow-2xl">
              Why Use Our Futures Prop Firm Comparison Tool?
            </h2>
            <p className="text-neutral-300 text-base leading-relaxed font-medium">
              Finding the right funding partner is critical for your trading career. We aggregate data from top-rated evaluation programs so you can quickly compare trailing drawdowns, profit targets, payout rules, and monthly data fees for trading CME derivatives like the ES and NQ.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Glass Card 1 */}
            <motion.div variants={scrollItemVariants} className="bg-[#0a0a0a]/80 backdrop-blur-3xl p-10 rounded-[2rem] border border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.8)] hover:bg-[#111111] hover:border-[#f97316]/50 hover:shadow-[0_0_40px_rgba(249,115,22,0.15)] transition-all duration-500 group">
              <div className="w-14 h-14 bg-[#f97316] rounded-2xl flex items-center justify-center mb-8 text-[#050505] group-hover:scale-110 group-hover:shadow-[0_0_25px_rgba(249,115,22,0.6)] transition-all duration-500">
                <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
              </div>
              <h3 className="text-white font-bold text-xl mb-4 tracking-tight">Real-Time Data</h3>
              <p className="text-neutral-400 text-sm leading-relaxed font-medium">
                Our database is synced dynamically. When a prop firm updates their challenge rules, discounts, or maximum allocation sizes, you see it here first.
              </p>
            </motion.div>

            {/* Glass Card 2 */}
            <motion.div variants={scrollItemVariants} className="bg-[#0a0a0a]/80 backdrop-blur-3xl p-10 rounded-[2rem] border border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.8)] hover:bg-[#111111] hover:border-[#f97316]/50 hover:shadow-[0_0_40px_rgba(249,115,22,0.15)] transition-all duration-500 group">
              <div className="w-14 h-14 bg-[#f97316] rounded-2xl flex items-center justify-center mb-8 text-[#050505] group-hover:scale-110 group-hover:shadow-[0_0_25px_rgba(249,115,22,0.6)] transition-all duration-500">
                <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
              </div>
              <h3 className="text-white font-bold text-xl mb-4 tracking-tight">Verified Reviews</h3>
              <p className="text-neutral-400 text-sm leading-relaxed font-medium">
                We pull direct Trustpilot ratings and filter out unverified firms, ensuring you only spend your evaluation fees on companies that actually process payouts.
              </p>
            </motion.div>

            {/* Glass Card 3 */}
            <motion.div variants={scrollItemVariants} className="bg-[#0a0a0a]/80 backdrop-blur-3xl p-10 rounded-[2rem] border border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.8)] hover:bg-[#111111] hover:border-[#f97316]/50 hover:shadow-[0_0_40px_rgba(249,115,22,0.15)] transition-all duration-500 group">
              <div className="w-14 h-14 bg-[#f97316] rounded-2xl flex items-center justify-center mb-8 text-[#050505] group-hover:scale-110 group-hover:shadow-[0_0_25px_rgba(249,115,22,0.6)] transition-all duration-500">
                <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path></svg>
              </div>
              <h3 className="text-white font-bold text-xl mb-4 tracking-tight">Advanced Filtering</h3>
              <p className="text-neutral-400 text-sm leading-relaxed font-medium">
                Sort challenges by account size, end-of-day vs intraday drawdown, and profit splits to match your exact day-trading strategy and risk tolerance.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* --- FAQ SECTION --- */}
      <motion.section 
        className="relative z-10 w-full py-24"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={scrollContainerVariants}
      >
        <div className="max-w-3xl mx-auto px-6">
          <motion.h2 variants={scrollItemVariants} className="text-3xl md:text-4xl font-black text-white mb-12 tracking-tight text-center drop-shadow-lg">
            Frequently Asked Questions
          </motion.h2>
          <div className="space-y-5">
            
            <motion.details variants={scrollItemVariants} className="group bg-[#0a0a0a]/90 backdrop-blur-2xl border border-white/5 rounded-2xl shadow-xl overflow-hidden transition-all duration-300 [&_summary::-webkit-details-marker]:hidden hover:border-[#f97316]/50 hover:shadow-[0_0_25px_rgba(249,115,22,0.1)]">
              <summary className="flex cursor-pointer items-center justify-between gap-1.5 p-6 text-white font-bold hover:text-[#f97316] transition-colors">
                <span className="tracking-tight text-base">What is an End of Day (EOD) Drawdown?</span>
                <span className="shrink-0 transition duration-300 group-open:-rotate-180 bg-[#f97316]/10 text-[#f97316] p-2 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                </span>
              </summary>
              <div className="px-6 pb-6 text-sm font-medium text-neutral-300 leading-relaxed border-t border-white/5 pt-4 bg-[#050505]">
                An End of Day (EOD) drawdown is calculated based on your account balance at the end of the trading session, rather than your highest open equity during the day. This is generally considered more favorable for traders than an intraday trailing drawdown, as it doesn't penalize you for unrealized profits that retrace before you close the trade.
              </div>
            </motion.details>

            <motion.details variants={scrollItemVariants} className="group bg-[#0a0a0a]/90 backdrop-blur-2xl border border-white/5 rounded-2xl shadow-xl overflow-hidden transition-all duration-300 [&_summary::-webkit-details-marker]:hidden hover:border-[#f97316]/50 hover:shadow-[0_0_25px_rgba(249,115,22,0.1)]">
              <summary className="flex cursor-pointer items-center justify-between gap-1.5 p-6 text-white font-bold hover:text-[#f97316] transition-colors">
                <span className="tracking-tight text-base">Do I have to pay for Level 2 Market Data?</span>
                <span className="shrink-0 transition duration-300 group-open:-rotate-180 bg-[#f97316]/10 text-[#f97316] p-2 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                </span>
              </summary>
              <div className="px-6 pb-6 text-sm font-medium text-neutral-300 leading-relaxed border-t border-white/5 pt-4 bg-[#050505]">
                This depends heavily on the firm. Some prop firms include standard Level 1 CME data in the challenge fee, while others require a separate monthly data fee (usually around $122/month per exchange) once you pass the evaluation and reach funded status. Always check the firm's specific data policy.
              </div>
            </motion.details>

            <motion.details variants={scrollItemVariants} className="group bg-[#0a0a0a]/90 backdrop-blur-2xl border border-white/5 rounded-2xl shadow-xl overflow-hidden transition-all duration-300 [&_summary::-webkit-details-marker]:hidden hover:border-[#f97316]/50 hover:shadow-[0_0_25px_rgba(249,115,22,0.1)]">
              <summary className="flex cursor-pointer items-center justify-between gap-1.5 p-6 text-white font-bold hover:text-[#f97316] transition-colors">
                <span className="tracking-tight text-base">How do profit splits work?</span>
                <span className="shrink-0 transition duration-300 group-open:-rotate-180 bg-[#f97316]/10 text-[#f97316] p-2 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                </span>
              </summary>
              <div className="px-6 pb-6 text-sm font-medium text-neutral-300 leading-relaxed border-t border-white/5 pt-4 bg-[#050505]">
                Most top-tier futures prop firms offer an 80/20 or 90/10 profit split in favor of the trader. Furthermore, many firms allow you to keep 100% of your first $8,000 to $10,000 in profits before the standard split takes effect.
              </div>
            </motion.details>

          </div>
        </div>
      </motion.section>

      {/* --- ADMIN TOOL (TEMPORARY FOR TESTING) --- */}
      <div className="relative z-10 w-full flex justify-center mb-16">
        <AdminSyncButton />
      </div>

      {/* --- FOOTER --- */}
      <motion.footer 
        className="relative z-10 w-full mt-10 pt-16 pb-8 px-6 overflow-hidden bg-transparent"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={scrollContainerVariants}
      >
        {/* Soft ultra-thin glowing top line (matches Wezzi grid lines) */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#f97316]/50 to-transparent shadow-[0_0_15px_rgba(249,115,22,0.6)]"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <motion.div variants={scrollItemVariants} className="col-span-1 md:col-span-2">
              <h3 className="text-white font-black text-2xl mb-4 tracking-tighter drop-shadow-md">PropFirmCompare<span className="text-[#f97316]">.</span></h3>
              <p className="text-neutral-400 text-sm font-medium leading-relaxed max-w-md mb-8">
                The industry standard platform for comparing futures prop firms. Discover, analyze, and choose the right funding program for your order flow and day trading strategy.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-[#f97316]/10 border border-[#f97316]/20 flex items-center justify-center text-[#f97316] hover:text-[#050505] hover:bg-[#f97316] transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(249,115,22,0.5)]"><svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg></a>
                <a href="#" className="w-10 h-10 rounded-full bg-[#f97316]/10 border border-[#f97316]/20 flex items-center justify-center text-[#f97316] hover:text-[#050505] hover:bg-[#f97316] transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(249,115,22,0.5)]"><svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-2 16h-2v-6h2v6zm-1-6.891c-.607 0-1.1-.496-1.1-1.109 0-.612.492-1.109 1.1-1.109s1.1.497 1.1 1.109c0 .613-.493 1.109-1.1 1.109zm8 6.891h-1.998v-2.861c0-1.881-2.002-1.722-2.002 0v2.861h-2v-6h2v1.093c.872-1.616 4-1.736 4 1.548v3.359z"/></svg></a>
              </div>
            </motion.div>
            
            <motion.div variants={scrollItemVariants}>
              <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-6 drop-shadow-md">Quick Links</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-neutral-400 hover:text-[#f97316] text-sm font-medium transition-colors">Compare Challenges</a></li>
                <li><a href="#" className="text-neutral-400 hover:text-[#f97316] text-sm font-medium transition-colors">Verified Firms</a></li>
                <li><a href="#" className="text-neutral-400 hover:text-[#f97316] text-sm font-medium transition-colors">Discounts & Promos</a></li>
              </ul>
            </motion.div>

            <motion.div variants={scrollItemVariants}>
              <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-6 drop-shadow-md">Support</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-neutral-400 hover:text-[#f97316] text-sm font-medium transition-colors">Contact Us</a></li>
                <li><a href="#" className="text-neutral-400 hover:text-[#f97316] text-sm font-medium transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-neutral-400 hover:text-[#f97316] text-sm font-medium transition-colors">Terms of Service</a></li>
              </ul>
            </motion.div>
          </div>

          <motion.div variants={scrollItemVariants} className="pt-8 border-t border-white/5 flex flex-col items-center text-center">
            <p className="text-[10px] text-neutral-600 font-medium max-w-4xl leading-relaxed mb-6">
              <strong>CFTC RULE 4.41</strong> - HYPOTHETICAL OR SIMULATED PERFORMANCE RESULTS HAVE CERTAIN LIMITATIONS. UNLIKE AN ACTUAL PERFORMANCE RECORD, SIMULATED RESULTS DO NOT REPRESENT ACTUAL TRADING. ALSO, SINCE THE TRADES HAVE NOT BEEN EXECUTED, THE RESULTS MAY HAVE UNDER-OR-OVER COMPENSATED FOR THE IMPACT, IF ANY, OF CERTAIN MARKET FACTORS, SUCH AS LACK OF LIQUIDITY. NO REPRESENTATION IS BEING MADE THAT ANY ACCOUNT WILL OR IS LIKELY TO ACHIEVE PROFIT OR LOSSES SIMILAR TO THOSE SHOWN.
            </p>
            <p className="text-xs text-neutral-500 font-bold tracking-widest uppercase">
              &copy; {new Date().getFullYear()} PropFirmCompare. All rights reserved.
            </p>
          </motion.div>
        </div>
      </motion.footer>

    </main>
  );
}