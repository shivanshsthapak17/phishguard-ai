import { motion } from "framer-motion";
import ConfidenceRing from "./ConfidenceRing";
import RecommendationPanel from "./RecommendationPanel";
import RiskMeter from "./RiskMeter";
import ScanActions from "./ScanActions";
import ThreatIndicators from "./ThreatIndicators";
import ThreatSummary from "./ThreatSummary";

export default function ScanResultCard({ result }) {
  if (!result) return null;
  return <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="mt-6 space-y-5"><div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400">Analysis complete</p><h2 className="mt-1 text-2xl font-bold text-white">Threat assessment</h2></div><ScanActions result={result} /></div><div className="grid gap-5 xl:grid-cols-[1.45fr_0.7fr_0.85fr]"><ThreatSummary result={result} /><ConfidenceRing value={result.confidence} /><RiskMeter score={result.risk_score} level={result.risk_level} /></div><div className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]"><ThreatIndicators factors={result.risk_factors} matchedRules={result.threat_intelligence?.matched_rules} /><RecommendationPanel recommendations={result.recommendation} /></div></motion.section>;
}
