"use client";
import { useState, useEffect } from 'react';

export default function MainDashboard() {
  const [activeTab, setActiveTab] = useState('challenges'); 
  const [challenges, setChallenges] = useState([]);
  const [firms, setFirms] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [firmFilter, setFirmFilter] = useState('Select');
  const [sizeFilter, setSizeFilter] = useState('Select');
  const [stepFilter, setStepFilter] = useState('Select');

  useEffect(() => {
    Promise.all([
      fetch('/api/challenges').then(res => res.json()),
      fetch('/api/firms').then(res => res.json())
    ]).then(([challengeData, firmData]) => {
      setChallenges(challengeData);
      setFirms(firmData);
      setLoading(false);
    });
  }, []);

  const filteredChallenges = challenges.filter(i => {
    const matchFirm = firmFilter === 'Select' || i.firm === firmFilter;
    const matchSize = sizeFilter === 'Select' || i.size === sizeFilter;
    const matchStep = stepFilter === 'Select' || i.plan === stepFilter;
    return matchFirm && matchSize && matchStep;
  });

  if (loading) return <div className="text-white p-20 text-center font-bold opacity-30">Syncing...</div>;

  const uniqueFirms = [...new Set(challenges.map(i => i.firm))];
  const uniqueSizes = [...new Set(challenges.map(i => i.size))];
  const uniqueSteps = [...new Set(challenges.map(i => i.plan))];

  return (
    <div className="w-full max-w-7xl mx-auto p-4 min-h-screen bg-transparent">
      
      {/* 1. SWITCHABLE BUTTONS (Centered Pill) */}
      <div className="flex justify-center mb-16">
        <div className="bg-[#121212]/60 backdrop-blur-xl p-1 rounded-full border border-white/5 flex items-center shadow-2xl">
          <button 
            onClick={() => setActiveTab('firms')}
            className={`px-10 py-2.5 rounded-full text-[11px] font-black uppercase tracking-widest transition-all ${activeTab === 'firms' ? 'bg-[#A7F3D0] text-black shadow-[0_0_20px_rgba(167,243,208,0.3)]' : 'text-neutral-500 hover:text-white'}`}
          >
            Firms
          </button>
          <button 
            onClick={() => setActiveTab('challenges')}
            className={`px-10 py-2.5 rounded-full text-[11px] font-black uppercase tracking-widest transition-all ${activeTab === 'challenges' ? 'bg-[#A7F3D0] text-black shadow-[0_0_20px_rgba(167,243,208,0.3)]' : 'text-neutral-500 hover:text-white'}`}
          >
            Challenges
          </button>
        </div>
      </div>

      {/* 2. HEADER & FILTERS (Floating on Grid) */}
      <div className="mb-10 px-4">
        <h1 className="text-4xl font-bold text-white mb-6 tracking-tight">
          {activeTab === 'challenges' ? "Challenges" : "Firms"}
        </h1>
        
        {activeTab === 'challenges' && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-bold text-neutral-600 uppercase tracking-[0.2em] mr-4">Showing {filteredChallenges.length}</span>
            <select value={firmFilter} onChange={(e) => setFirmFilter(e.target.value)} className="bg-neutral-900/50 text-neutral-400 text-[10px] font-bold py-2 px-4 rounded-lg border border-white/5 outline-none hover:border-white/10 transition-all">
              <option value="Select">Firm: Select</option>
              {uniqueFirms.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
            <select value={sizeFilter} onChange={(e) => setSizeFilter(e.target.value)} className="bg-neutral-900/50 text-neutral-400 text-[10px] font-bold py-2 px-4 rounded-lg border border-white/5 outline-none hover:border-white/10 transition-all">
              <option value="Select">Size: Select</option>
              {uniqueSizes.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <select value={stepFilter} onChange={(e) => setStepFilter(e.target.value)} className="bg-neutral-900/50 text-neutral-400 text-[10px] font-bold py-2 px-4 rounded-lg border border-white/5 outline-none hover:border-white/10 transition-all">
              <option value="Select">Step: Select</option>
              {uniqueSteps.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
        )}
      </div>

      {/* 3. THE TABLE (Floating Rows, No Box Background) */}
      <div className="overflow-x-auto px-4 pb-20">
        <table className="w-full text-left border-separate border-spacing-y-3">
          <thead>
            <tr className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-700">
              <th className="px-6 pb-4">Firm</th>
              {activeTab === 'challenges' ? (
                <>
                  <th className="px-4 pb-4">Plan</th>
                  <th className="px-4 pb-4">Size</th>
                  <th className="px-4 pb-4 hidden lg:table-cell">Profit Target</th>
                  <th className="px-4 pb-4 hidden lg:table-cell">Max Drawdown</th>
                  <th className="px-4 pb-4 hidden md:table-cell">Split</th>
                  <th className="px-6 pb-4 text-right">Price</th>
                </>
              ) : (
                <>
                  <th className="px-4 pb-4">Rating</th>
                  <th className="px-4 pb-4">Country</th>
                  <th className="px-4 pb-4">Years</th>
                  <th className="px-4 pb-4 hidden md:table-cell text-right">Max Allocation</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {(activeTab === 'challenges' ? filteredChallenges : firms).map((item) => (
              <tr key={item.id} className="group">
                {/* FIRM COLUMN */}
                <td className="bg-[#121212]/90 backdrop-blur-md first:rounded-l-2xl px-6 py-6 border-t border-b border-l border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-black border border-white/5 flex items-center justify-center p-2">
                      {item.logo && <img src={item.logo} className="w-full h-full object-contain" alt="logo" />}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white tracking-tight leading-none mb-1">{item.firm || item.name}</div>
                      <div className="flex items-center gap-1.5 text-[10px] text-neutral-500 font-bold uppercase tracking-tighter">
                         <span className="text-emerald-500">★★★★★</span> {item.trustpilot || item.rating}
                      </div>
                    </div>
                  </div>
                </td>

                {activeTab === 'challenges' ? (
                  <>
                    <td className="bg-[#121212]/90 backdrop-blur-md border-t border-b border-white/5 px-4 py-6 text-sm font-bold text-white uppercase italic">{item.plan}</td>
                    <td className="bg-[#121212]/90 backdrop-blur-md border-t border-b border-white/5 px-4 py-6 text-base font-black text-white italic">{item.size}</td>
                    <td className="bg-[#121212]/90 backdrop-blur-md border-t border-b border-white/5 px-4 py-6 hidden lg:table-cell text-[13px] font-bold text-neutral-400">{item.target}</td>
                    <td className="bg-[#121212]/90 backdrop-blur-md border-t border-b border-white/5 px-4 py-6 hidden lg:table-cell text-[13px] font-bold text-neutral-400">{item.drawdown}</td>
                    <td className="bg-[#121212]/90 backdrop-blur-md border-t border-b border-white/5 px-4 py-6 hidden md:table-cell text-sm font-bold text-emerald-500 tracking-widest">{item.split}</td>
                    <td className="bg-[#121212]/90 backdrop-blur-md border-t border-b border-r border-white/5 last:rounded-r-2xl px-6 py-6 text-right">
                      <div className="flex items-center justify-end gap-5">
                        <div className="flex flex-col items-end">
                          <span className="text-xl font-black text-white leading-none">{item.price}</span>
                          {item.oldPrice && <span className="text-[10px] text-neutral-700 line-through mt-1 font-bold">{item.oldPrice}</span>}
                        </div>
                        <button className="bg-[#A7F3D0] hover:bg-white text-black px-6 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest shadow-[0_0_30px_rgba(167,243,208,0.1)] transition-all active:scale-95">Buy</button>
                      </div>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="bg-[#121212]/90 backdrop-blur-md border-t border-b border-white/5 px-4 py-6 text-emerald-500 font-black text-[10px] uppercase tracking-widest italic tracking-tighter">Verified</td>
                    <td className="bg-[#121212]/90 backdrop-blur-md border-t border-b border-white/5 px-4 py-6 text-sm font-bold text-white">{item.country}</td>
                    <td className="bg-[#121212]/90 backdrop-blur-md border-t border-b border-white/5 px-4 py-6 text-sm font-black text-white italic">{item.years}Y</td>
                    <td className="bg-[#121212]/90 backdrop-blur-md border-t border-b border-r border-white/5 last:rounded-r-2xl px-6 py-6 text-right font-black text-white italic text-xl tracking-tighter">{item.allocation}</td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        
        <div className="mt-12 flex justify-center">
            <button className="px-10 py-3 rounded-full border border-white/5 text-[11px] font-black uppercase tracking-widest text-neutral-500 hover:text-white hover:bg-white/5 transition-all">View More</button>
        </div>
      </div>
    </div>
  );
}