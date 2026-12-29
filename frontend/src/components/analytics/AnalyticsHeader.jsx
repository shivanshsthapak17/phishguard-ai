import { motion } from "framer-motion";
import { BarChart3 } from "lucide-react";

export default function AnalyticsHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="flex items-center justify-between mb-8"
    >
      <div>
        <div className="flex items-center gap-3">
          <BarChart3 className="text-cyan-400" size={32} />
          <h1 className="text-4xl font-bold text-white">
            Security Analytics
          </h1>
        </div>

        <p className="text-slate-400 mt-2">
          Real-time insights into phishing detection activity.
        </p>
      </div>
    </motion.div>
  );
}