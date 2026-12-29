import { useState } from "react";
import toast from "react-hot-toast";
import { Mail } from "lucide-react";
import DashboardLayout from "../layouts/DashboardLayout";
import ScanInputCard from "../components/scanner/ScanInputCard";
import ScanLoading from "../components/scanner/ScanLoading";
import ScanResultCard from "../components/scanner/ScanResultCard";
import { scanEmail } from "../services/scanService";

export default function EmailScanner() {
  const [subject, setSubject] = useState(""); const [body, setBody] = useState(""); const [loading, setLoading] = useState(false); const [result, setResult] = useState(null);
  const submit = async (event) => { event.preventDefault(); if (!subject.trim() || !body.trim()) return toast.error("Enter both an email subject and body."); setLoading(true); const pending = toast.loading("Analyzing email content…"); try { const response = await scanEmail(subject.trim(), body.trim()); setResult(response.data.data); toast.success("Email analysis complete", { id: pending }); } catch (error) { toast.error(error.response?.data?.message || "Email scan failed.", { id: pending }); } finally { setLoading(false); } };
  return <DashboardLayout><div className="mx-auto w-full max-w-7xl"><ScanInputCard title="Email threat analyzer" description="Evaluate email language for phishing and social-engineering indicators." icon={Mail} onSubmit={submit} loading={loading} submitLabel="Analyze email"><input value={subject} onChange={(event) => setSubject(event.target.value)} placeholder="Email subject" className="w-full rounded-xl border border-slate-700 bg-slate-950/60 px-4 py-3.5 text-slate-100 outline-none transition focus:border-cyan-300" /><div className="relative"><Mail size={19} className="absolute left-4 top-4 text-cyan-300" /><textarea rows={9} value={body} onChange={(event) => setBody(event.target.value)} placeholder="Paste the email body for analysis…" className="w-full resize-y rounded-xl border border-slate-700 bg-slate-950/60 py-3.5 pl-11 pr-4 text-slate-100 outline-none transition focus:border-cyan-300" /></div></ScanInputCard>{loading && <ScanLoading />}<ScanResultCard result={result} /></div></DashboardLayout>;
}
