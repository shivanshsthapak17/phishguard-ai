import { FileText, Globe, Mail, ScanSearch } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const actions = [{ label: "Scan text", icon: FileText, path: "/text-scanner" }, { label: "Analyze email", icon: Mail, path: "/email-scanner" }, { label: "Inspect URL", icon: Globe, path: "/url-scanner" }];

export default function QuickActions() {
  const navigate = useNavigate();
  const goToScan = (action) => { toast.success(`Opening ${action.label.toLowerCase()}`); navigate(action.path); };
  return <section className="rounded-2xl border border-cyan-400/15 bg-gradient-to-br from-cyan-400/10 to-slate-900/70 p-5 shadow-xl shadow-slate-950/20"><div className="mb-5 flex items-center gap-3"><span className="rounded-xl bg-cyan-400/15 p-2 text-cyan-300"><ScanSearch size={19} /></span><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400">Response center</p><h2 className="mt-1 text-lg font-semibold text-white">Quick actions</h2></div></div><div className="grid gap-3 sm:grid-cols-3">{actions.map((action) => <motion.button whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }} key={action.path} onClick={() => goToScan(action)} className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-950/50 p-3 text-left text-sm font-medium text-slate-200 transition hover:border-cyan-300/40 hover:bg-slate-900"><action.icon size={18} className="text-cyan-300" />{action.label}</motion.button>)}</div></section>;
}
