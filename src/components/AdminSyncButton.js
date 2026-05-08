"use client";
import { useState } from "react";

export default function AdminSyncButton() {
  const [status, setStatus] = useState("Idle");

  const runSync = async () => {
    setStatus("Scraping Competitor (This takes ~10-15 seconds)...");
    try {
      const res = await fetch("/api/admin/sync", { method: "POST" });
      const data = await res.json();
      
      if (res.ok) {
        setStatus(`✅ ${data.message}`);
      } else {
        setStatus(`❌ Sync Failed: ${data.error}`);
      }
    } catch (error) {
      setStatus("❌ Network Error");
    }
  };

  return (
    <div className="p-6 border border-white/10 rounded-2xl bg-[#0a0a0a]/90 backdrop-blur-xl max-w-sm mx-auto mt-10 text-center shadow-[0_20px_50px_rgba(0,0,0,0.7)]">
      <div className="w-3 h-3 rounded-full bg-[#f97316] animate-pulse mx-auto mb-4"></div>
      <h3 className="text-white font-bold text-lg mb-2">Admin Data Sync</h3>
      <p className="text-sm text-neutral-400 mb-6">Bypass JavaScript and pull live data directly from the target URL into Airtable.</p>
      
      <button 
        onClick={runSync}
        disabled={status.includes("Scraping")}
        className="w-full bg-[#f97316] text-[#050505] px-4 py-3 rounded-xl font-bold hover:bg-[#fb923c] disabled:opacity-50 transition-all shadow-lg"
      >
        {status.includes("Scraping") ? "Running Extraction..." : "Run Scraper Now"}
      </button>
      
      <p className="text-sm text-[#f97316] mt-4 font-medium">{status}</p>
    </div>
  );
}