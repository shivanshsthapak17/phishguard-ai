import { motion } from "framer-motion";

export default function RecentThreatsTable({ scans }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="rounded-2xl bg-slate-900 border border-slate-800 p-6 mt-8"
    >
      <h2 className="text-xl font-semibold text-white mb-6">
        Recent Scan Activity
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b border-slate-800">
            <tr className="text-slate-400 text-sm">
              <th className="text-left py-3">Type</th>
              <th className="text-left py-3">Prediction</th>
              <th className="text-left py-3">Confidence</th>
              <th className="text-left py-3">Risk</th>
            </tr>
          </thead>

          <tbody>
            {scans.map((scan) => (
              <tr
                key={scan.id}
                className="border-b border-slate-800 hover:bg-slate-800/40 transition"
              >
                <td className="py-4 capitalize text-slate-200">
                  {scan.scan_type}
                </td>

                <td className="py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      scan.prediction === "Phishing"
                        ? "bg-red-500/20 text-red-400"
                        : "bg-green-500/20 text-green-400"
                    }`}
                  >
                    {scan.prediction}
                  </span>
                </td>

                <td className="py-4 text-slate-300">
                  {Math.round(scan.confidence)}%
                </td>

                <td className="py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      scan.risk_level === "High"
                        ? "bg-red-500/20 text-red-400"
                        : scan.risk_level === "Medium"
                        ? "bg-yellow-500/20 text-yellow-400"
                        : "bg-green-500/20 text-green-400"
                    }`}
                  >
                    {scan.risk_level}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {scans.length === 0 && (
          <div className="text-center py-10 text-slate-500">
            No scans available.
          </div>
        )}
      </div>
    </motion.div>
  );
}