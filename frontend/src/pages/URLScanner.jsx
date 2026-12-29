import { useState } from "react";
import toast from "react-hot-toast";
import { Globe } from "lucide-react";
import DashboardLayout from "../layouts/DashboardLayout";
import ScanInputCard from "../components/scanner/ScanInputCard";
import ScanLoading from "../components/scanner/ScanLoading";
import ScanResultCard from "../components/scanner/ScanResultCard";
import { scanURL } from "../services/scanService";

export default function URLScanner() {
  const [url, setUrl] = useState(""); const [loading, setLoading] = useState(false); const [result, setResult] = useState(null);
  const submit = async (event) => { event.preventDefault(); if (!url.trim()) return toast.error("Enter a URL to analyze."); setLoading(true); const pending = toast.loading("Analyzing URL intelligence…"); try { const response = await scanURL(url.trim()); setResult(response.data.data); toast.success("URL analysis complete", { id: pending }); } catch (error) { toast.error(error.response?.data?.message || "URL scan failed.", { id: pending }); } finally { setLoading(false); } };
  return <DashboardLayout><div className="mx-auto w-full max-w-7xl"><ScanInputCard title="URL threat analyzer" description="Inspect links for phishing signals and malicious domain intelligence." icon={Globe} onSubmit={submit} loading={loading} submitLabel="Analyze URL"><div className="relative"><Globe size={19} className="absolute left-4 top-4 text-cyan-300" /><input value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https://example.com" className="w-full rounded-xl border border-slate-700 bg-slate-950/60 py-3.5 pl-11 pr-4 text-slate-100 outline-none transition focus:border-cyan-300" /></div></ScanInputCard>{loading && <ScanLoading />}<ScanResultCard result={result} /></div></DashboardLayout>;
}
