import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

export default function ThreatDistributionChart({ summary }) {
  const data = [{ name: "Safe", value: summary.safe || 0, color: "#34d399" }, { name: "Phishing", value: summary.phishing || 0, color: "#fb7185" }];
  return <section className="rounded-2xl border border-white/8 bg-slate-900/75 p-5 shadow-xl shadow-slate-950/20"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400">Risk composition</p><h2 className="mt-1 text-lg font-semibold text-white">Threat distribution</h2></div><div className="h-72"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={data} dataKey="value" nameKey="name" innerRadius={58} outerRadius={88} paddingAngle={5}>{data.map((entry) => <Cell key={entry.name} fill={entry.color} />)}</Pie><Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #334155", borderRadius: "12px" }} /><Legend verticalAlign="bottom" iconType="circle" /></PieChart></ResponsiveContainer></div></section>;
}
