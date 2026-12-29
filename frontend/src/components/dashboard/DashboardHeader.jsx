import { motion } from "framer-motion";
import { RefreshCw, ShieldCheck } from "lucide-react";

export default function DashboardHeader({ user, loading, onRefresh }) {
  return <motion.header initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
    <div>
      <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400"><ShieldCheck size={16} /> Security operations center</div>
      <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Command Center</h1>
      <p className="mt-2 text-sm text-slate-400">Welcome back{user?.name ? `, ${user.name}` : ""}. Here is your threat posture at a glance.</p>
    </div>
    <button onClick={onRefresh} disabled={loading} className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2.5 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/20 disabled:cursor-not-allowed disabled:opacity-60">
      <RefreshCw size={16} className={loading ? "animate-spin" : ""} /> {loading ? "Refreshing" : "Refresh intelligence"}
    </button>
  </motion.header>;
}
