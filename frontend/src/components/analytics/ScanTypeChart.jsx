import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function ScanTypeChart({ scans }) {
  const counts = {
    URL: 0,
    Email: 0,
    Text: 0,
  };

  scans.forEach((scan) => {
    const type = scan.scan_type?.toLowerCase();

    if (type === "url") counts.URL++;
    else if (type === "email") counts.Email++;
    else counts.Text++;
  });

  const data = [
    { name: "URL", value: counts.URL },
    { name: "Email", value: counts.Email },
    { name: "Text", value: counts.Text },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl bg-slate-900 border border-slate-800 p-6"
    >
      <h2 className="text-xl font-semibold mb-5 text-white">
        Scan Type Distribution
      </h2>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />

            <XAxis dataKey="name" stroke="#cbd5e1" />

            <Tooltip />

            <Bar
              dataKey="value"
              fill="#06b6d4"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}