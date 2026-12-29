import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { getHistory } from "../services/historyService";

export default function History() {
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getHistory()
      .then((response) => setHistory(response.data.data))
      .catch((requestError) => setError(requestError.response?.data?.message || "Unable to load scan history."));
  }, []);

  return <DashboardLayout>
    <h1 className="text-3xl font-bold mb-8">Scan History</h1>
    {error && <p className="mb-4 text-red-400">{error}</p>}
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 overflow-x-auto">
      <table className="w-full text-left">
        <thead><tr className="text-slate-400 border-b border-slate-800"><th className="pb-3">Type</th><th className="pb-3">Prediction</th><th className="pb-3">Confidence</th><th className="pb-3">Risk</th></tr></thead>
        <tbody>{history.map((scan) => <tr key={scan.id} className="border-b border-slate-800"><td className="py-4">{scan.scan_type}</td><td className={scan.prediction === "Phishing" ? "text-red-400" : "text-green-400"}>{scan.prediction}</td><td>{Math.round(scan.confidence)}%</td><td>{scan.risk_level}</td></tr>)}</tbody>
      </table>
      {!error && history.length === 0 && <p className="pt-4 text-slate-400">No scans yet.</p>}
    </div>
  </DashboardLayout>;
}
