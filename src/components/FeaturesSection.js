"use client";
import { motion } from "framer-motion";

const features = [
  {
    title: "Deep Rule Analysis",
    description: "Trailing vs. static drawdowns? Hidden consistency rules? We read the fine print so you don't blow an account on a technicality.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
    colSpan: "md:col-span-2",
  },
  {
    title: "True Payout Verification",
    description: "Filter by actual profit splits, first payout minimums, and withdrawal speeds. No more waiting 30 days for your own capital.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    colSpan: "md:col-span-1",
  },
  {
    title: "Platform & Tool Matching",
    description: "Stop guessing if your setup is supported. Instantly filter firms that natively integrate with advanced charting and order flow platforms like Quantower for precise NQ and ES executions.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
    colSpan: "md:col-span-1",
  },
  {
    title: "Instant vs. Evaluation",
    description: "Compare the long-term ROI of paying more for instant funding versus grinding through a 2-step challenge.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    colSpan: "md:col-span-2",
  }
];

export default function FeaturesSection() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 py-24 relative z-10">
      
      {/* Section Header */}
      <div className="text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-medium tracking-tight text-[var(--color-brand-white)] mb-4"
          style={{ fontFamily: "Georgia, serif" }}
        >
          The edge you need to pass and scale.
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-neutral-400 max-w-2xl mx-auto text-sm md:text-base"
        >
          We parse the 30-page terms of service agreements so you don't have to. Compare what actually matters.
        </motion.p>
      </div>

      {/* Bento Box Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`bg-neutral-900/50 backdrop-blur-sm border border-neutral-800/80 rounded-3xl p-8 hover:border-[var(--color-brand-base)]/50 transition-colors group ${feature.colSpan}`}
          >
            <div className="w-12 h-12 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-center text-[var(--color-brand-base)] mb-6 group-hover:scale-110 group-hover:bg-[var(--color-brand-dark)]/20 transition-all duration-300">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold text-[var(--color-brand-white)] mb-3">
              {feature.title}
            </h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}