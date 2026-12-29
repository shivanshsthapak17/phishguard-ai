import { motion } from "framer-motion";

export default function ConfidenceRing({ value = 0 }) {
  const confidence = Math.max(0, Math.min(100, Math.round(value)));
  const radius = 48; const circumference = 2 * Math.PI * radius; const offset = circumference - (confidence / 100) * circumference;
  const color = confidence >= 80 ? "#22d3ee" : confidence >= 50 ? "#fbbf24" : "#94a3b8";
  return <div className="flex flex-col items-center rounded-2xl border border-white/8 bg-slate-900/75 p-5"><p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Confidence</p><div className="relative h-28 w-28"><svg viewBox="0 0 120 120" className="-rotate-90"><circle cx="60" cy="60" r={radius} fill="none" stroke="#1e293b" strokeWidth="10" /><motion.circle cx="60" cy="60" r={radius} fill="none" stroke={color} strokeWidth="10" strokeLinecap="round" strokeDasharray={circumference} initial={{ strokeDashoffset: circumference }} animate={{ strokeDashoffset: offset }} transition={{ duration: 0.8, ease: "easeOut" }} /></svg><span className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-white">{confidence}%</span></div></div>;
}
