import { useState } from "react";
import toast from "react-hot-toast";
import { FileText } from "lucide-react";
import DashboardLayout from "../layouts/DashboardLayout";
import ScanInputCard from "../components/scanner/ScanInputCard";
import ScanLoading from "../components/scanner/ScanLoading";
import ScanResultCard from "../components/scanner/ScanResultCard";
import { scanText } from "../services/scanService";

export default function TextScanner() {
  const [text, setText] = useState(""); const [loading, setLoading] = useState(false); const [result, setResult] = useState(null);
  const submit = async (event) => { event.preventDefault(); if (!text.trim()) return toast.error("Enter content to analyze."); setLoading(true); const pending = toast.loading("Analyzing text signals…"); try { const response = await scanText(text.trim()); setResult(response.data.data); toast.success("Text analysis complete", { id: pending }); } catch (error) { toast.error(error.response?.data?.message || "Text scan failed.", { id: pending }); } finally { setLoading(false); } };
  return <DashboardLayout><div className="mx-auto w-full max-w-7xl"><ScanInputCard title="Text threat analyzer" description="Analyze messages, chat content, and suspicious communications for phishing risk." icon={FileText} onSubmit={submit} loading={loading} submitLabel="Analyze text"><div className="relative"><FileText size={19} className="absolute left-4 top-4 text-cyan-300" /><textarea rows={10} value={text} onChange={(event) => setText(event.target.value)} placeholder="Paste suspicious text here…" className="w-full resize-y rounded-xl border border-slate-700 bg-slate-950/60 py-3.5 pl-11 pr-4 text-slate-100 outline-none transition focus:border-cyan-300" /></div></ScanInputCard>{loading && <ScanLoading />}<ScanResultCard result={result} /></div></DashboardLayout>;
}
