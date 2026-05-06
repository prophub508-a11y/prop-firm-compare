"use client";
import { useState, useEffect } from 'react';

// Custom components for specific UI visuals
const ProfitSplitVisual = ({ split }) => {
  if (!split) return null;
  const take = parseInt(split.split('/')[0]);
  const activeBars = Math.round((take / 100) * 5);
  return (
    <div className="flex gap-1 ml-2">
      {[...Array(5)].map((_, i) => (
        <div key={i} className={`w-1 h-3 rounded-sm ${i < activeBars ? 'bg-[#10b981]' : 'bg-[#1f2937]'}`} />
      ))}
    </div>
  );
};

export default function ChallengesTable() {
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
      setChallenges(challengeData || []);
      setFirms(firmData || []);
      setLoading(false);
    }).catch(err => console.error("Error fetching data:", err));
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
    <div className="w-full max-w-7xl mx-auto p-6 bg-transparent min-h-screen font-sans">
      
      {/* 1. SWITCHABLE TABS (Centered Pill) */}
      <div className="flex justify-center mb-12">
        <div className="bg-[#111111] p-1 rounded-full border border-[#1f2937] flex gap-1 shadow-2xl">
          <button 
            onClick={() => setActiveTab('firms')}
            className={`px-10 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'firms' ? 'bg-[#A7F3D0] text-black shadow-[0_0_15px_rgba(167,243,208,0.4)]' : 'text-neutral-500 hover:text-white'}`}
          >
            Firms
          </button>
          <button 
            onClick={() => setActiveTab('challenges')}
            className={`px-10 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'challenges' ? 'bg-[#A7F3D0] text-black shadow-[0_0_15px_rgba(167,243,208,0.4)]' : 'text-neutral-500 hover:text-white'}`}
          >
            Challenges
          </button>
        </div>
      </div>

      {/* 2. HEADER & FILTERS */}
      <div className="mb-8 px-2">
        <h1 className="text-4xl font-bold text-white mb-6 capitalize tracking-tight">{activeTab}</h1>
        {activeTab === 'challenges' && (
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm text-neutral-500 mr-4 font-medium">Showing <span className="text-[#10b981] font-bold">{filteredChallenges.length}</span> challenges</span>
            <select value={firmFilter} onChange={(e) => setFirmFilter(e.target.value)} className="bg-[#111111] text-neutral-300 text-xs py-2 px-3 rounded-md border border-[#1f2937] outline-none cursor-pointer hover:border-neutral-700 transition-all">
              <option value="Select">Firm: Select</option>
              {uniqueFirms.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
            <select value={sizeFilter} onChange={(e) => setSizeFilter(e.target.value)} className="bg-[#111111] text-neutral-300 text-xs py-2 px-3 rounded-md border border-[#1f2937] outline-none cursor-pointer hover:border-neutral-700 transition-all">
              <option value="Select">Size: Select</option>
              {uniqueSizes.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <select value={stepFilter} onChange={(e) => setStepFilter(e.target.value)} className="bg-[#111111] text-neutral-300 text-xs py-2 px-3 rounded-md border border-[#1f2937] outline-none cursor-pointer hover:border-neutral-700 transition-all">
              <option value="Select">Step: Select</option>
              {uniqueSteps.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
        )}
      </div>

      {/* 3. TABLE BODY (Floating Rows, Aligned Columns) */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-separate border-spacing-y-3">
          <thead>
            <tr className="text-xs font-bold uppercase tracking-widest text-neutral-500">
              <th className="px-6 pb-2 w-1/4">Firm</th>
              {activeTab === 'challenges' ? (
                <>
                  <th className="px-4 pb-2 w-[12%]">Plan</th>
                  <th className="px-4 pb-2 w-[12%]">Size</th>
                  <th className="px-4 pb-2 w-[12%] hidden lg:table-cell">Target</th>
                  <th className="px-4 pb-2 w-[12%] hidden lg:table-cell">Drawdown</th>
                  <th className="px-4 pb-2 w-[12%] hidden md:table-cell">Split</th>
                  <th className="px-6 pb-2 w-[15%] text-right">Price</th>
                </>
              ) : (
                <>
                  <th className="px-4 pb-2 w-[12%]">Rating</th>
                  <th className="px-4 pb-2 w-[12%]">Country</th>
                  <th className="px-4 pb-2 w-[12%]">Years</th>
                  <th className="px-6 pb-2 w-[15%] text-right">Allocation</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {(activeTab === 'challenges' ? filteredChallenges : firms).map((item) => (
              <tr key={item.id} className="group transition-transform duration-200">
                {/* FIRM COLUMN */}
                <td className="bg-[#0b0b0b] first:rounded-l-2xl px-6 py-5 border-t border-b border-l border-[#111111]">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-black border border-[#1f2937] flex items-center justify-center p-1.5 shadow-inner flex-shrink-0">
                      {item.logo && <img src={item.logo} className="w-full h-full object-contain" alt="" />}
                    </div>
                    <div>
                      <div className="text-[15px] font-bold text-white tracking-tight leading-none mb-1.5">{item.firm || item.name}</div>
                      <div className="flex items-center gap-1.5 text-xs text-neutral-500 font-bold">
                        <span>{item.trustpilot || item.rating}</span>
                        {/* BIGGER STARS */}
                        <div className="flex text-[#10b981] text-sm tracking-tighter">★★★★★</div>
                      </div>
                    </div>
                  </div>
                </td>

                {activeTab === 'challenges' ? (
                  <>
                    <td className="bg-[#0b0b0b] border-t border-b border-[#111111] px-4 py-5 text-sm font-bold text-white uppercase italic tracking-wide">
                      {item.plan} <span className="bg-[#1f2937] text-neutral-500 text-[9px] px-1.5 py-0.5 rounded ml-1 font-bold uppercase tracking-tight">Challenge</span>
                    </td>
                    <td className="bg-[#0b0b0b] border-t border-b border-[#111111] px-4 py-5 text-base font-black text-white italic tracking-tight">{item.size}</td>
                    <td className="bg-[#0b0b0b] border-t border-b border-[#111111] px-4 py-5 hidden lg:table-cell text-sm font-bold text-neutral-400">{item.target}</td>
                    <td className="bg-[#0b0b0b] border-t border-b border-[#111111] px-4 py-5 hidden lg:table-cell">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-neutral-400">{item.drawdown}</span>
                        <span className="text-[9px] bg-red-900/30 text-red-500 px-1.5 py-0.5 rounded font-black uppercase tracking-widest">{item.ddBadge}</span>
                      </div>
                    </td>
                    <td className="bg-[#0b0b0b] border-t border-b border-[#111111] px-4 py-5 hidden md:table-cell">
                      <div className="flex items-center">
                        <span className="text-sm font-bold text-white tracking-widest">{item.split}</span>
                        <ProfitSplitVisual split={item.split} />
                      </div>
                    </td>
                    <td className="bg-[#0b0b0b] last:rounded-r-2xl px-6 py-5 border-t border-b border-r border-[#111111] text-right">
                      <div className="flex items-center justify-end gap-4">
                        <div className="flex flex-col items-end">
                          <div className="text-lg font-black text-white leading-none tracking-tight">{item.price}</div>
                          {item.oldPrice && <div className="text-[10px] text-neutral-600 line-through mt-1.5 font-bold italic tracking-wider">{item.oldPrice}</div>}
                        </div>
                        <button className="bg-[#10b981] hover:bg-[#34d399] text-black px-6 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all shadow-[0_4px_20px_rgba(16,185,129,0.2)] active:scale-95">Buy</button>
                      </div>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="bg-[#0b0b0b] border-t border-b border-[#111111] px-4 py-5 text-emerald-500 font-black text-xs uppercase italic tracking-widest">Verified</td>
                    <td className="bg-[#0b0b0b] border-t border-b border-[#111111] px-4 py-5 text-sm font-bold text-white tracking-wide">{item.country}</td>
                    <td className="bg-[#0b0b0b] border-t border-b border-[#111111] px-4 py-5 text-sm font-black text-white italic tracking-tighter">{item.years}Y</td>
                    <td className="bg-[#0b0b0b] last:rounded-r-2xl px-6 py-5 border-t border-b border-r border-[#111111] text-right font-black text-white italic text-xl tracking-tighter">{item.allocation}</td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-12 flex justify-center pb-20">
        <button className="bg-[#111111] border border-[#1f2937] text-white px-10 py-2.5 rounded-full text-xs font-bold hover:bg-[#1f2937] transition-all tracking-widest shadow-lg">View More</button>
      </div>
    </div>
  );
}