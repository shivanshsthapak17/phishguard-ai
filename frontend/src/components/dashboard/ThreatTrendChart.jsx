import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const tooltipStyle = { background: "#0f172a", border: "1px solid #334155", borderRadius: "12px" };

export default function ThreatTrendChart({ scans }) {
  const grouped = scans.slice().reverse().reduce((acc, scan, index) => {
    const date = scan.created_at ? new Date(scan.created_at).toLocaleDateString(undefined, { month: "short", day: "numeric" }) : `Scan ${index + 1}`;
    const item = acc.find((entry) => entry.date === date) || { date, phishing: 0, safe: 0 };
    if (!acc.includes(item)) acc.push(item);
    item[scan.prediction === "Phishing" ? "phishing" : "safe"] += 1;
    return acc;
  }, []);
  const data = grouped.length ? grouped : [{ date: "No activity", phishing: 0, safe: 0 }];
  return <section className="rounded-2xl border border-white/8 bg-slate-900/75 p-5 shadow-xl shadow-slate-950/20"><div className="mb-6"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400">Threat activity</p><h2 className="mt-1 text-lg font-semibold text-white">Detection trend</h2></div><div className="h-72"><ResponsiveContainer width="100%" height="100%"><AreaChart data={data}><defs><linearGradient id="phishingGradient" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#fb7185" stopOpacity={0.45} /><stop offset="100%" stopColor="#fb7185" stopOpacity={0} /></linearGradient></defs><CartesianGrid stroke="#334155" strokeDasharray="3 3" vertical={false} /><XAxis dataKey="date" stroke="#94a3b8" tickLine={false} axisLine={false} /><YAxis allowDecimals={false} stroke="#94a3b8" tickLine={false} axisLine={false} /><Tooltip contentStyle={tooltipStyle} /><Area type="monotone" dataKey="phishing" name="Threats" stroke="#fb7185" strokeWidth={2.5} fill="url(#phishingGradient)" /><Area type="monotone" dataKey="safe" name="Safe" stroke="#22d3ee" strokeWidth={2} fill="transparent" /></AreaChart></ResponsiveContainer></div></section>;
}
