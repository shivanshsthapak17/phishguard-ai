import { motion } from "framer-motion";
import { Activity, ShieldAlert, ShieldCheck, Target } from "lucide-react";

const metrics = [
  { label: "Total scans", key: "total_scans", icon: Activity, tone: "text-cyan-300", glow: "from-cyan-400/20" },
  { label: "Threats blocked", key: "phishing", icon: ShieldAlert, tone: "text-rose-300", glow: "from-rose-400/20" },
  { label: "Trusted content", key: "safe", icon: ShieldCheck, tone: "text-emerald-300", glow: "from-emerald-400/20" },
];

export default function KPICards({ summary }) {
  const threatRate = summary.total_scans ? Math.round((summary.phishing / summary.total_scans) * 100) : 0;
  const values = [...metrics, { label: "Threat rate", value: `${threatRate}%`, icon: Target, tone: "text-amber-300", glow: "from-amber-400/20" }];
  return <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
    {values.map(({ label, key, value, icon: Icon, tone, glow }, index) => <motion.article key={label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }} className={`relative overflow-hidden rounded-2xl border border-white/8 bg-slate-900/75 p-5 shadow-xl shadow-slate-950/20`}>
      <div className={`absolute inset-x-0 top-0 h-20 bg-gradient-to-b ${glow} to-transparent`} />
      <div className="relative flex items-start justify-between"><div><p className="text-sm text-slate-400">{label}</p><p className="mt-3 text-3xl font-bold text-white">{value ?? summary[key] ?? 0}</p></div><span className={`rounded-xl border border-white/10 bg-slate-950/40 p-2.5 ${tone}`}><Icon size={21} /></span></div>
    </motion.article>)}
  </section>;
}
