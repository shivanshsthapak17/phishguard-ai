import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import useAuth from "../hooks/useAuth";
import DashboardLayout from "../layouts/DashboardLayout";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import KPICards from "../components/dashboard/KPICards";
import ThreatTrendChart from "../components/dashboard/ThreatTrendChart";
import ThreatDistributionChart from "../components/dashboard/ThreatDistributionChart";
import RecentActivity from "../components/dashboard/RecentActivity";
import QuickActions from "../components/dashboard/QuickActions";
import ThreatFeed from "../components/dashboard/ThreatFeed";
import { getRecentScans, getSummary } from "../services/analyticsService";

const emptySummary = { total_scans: 0, phishing: 0, safe: 0 };

export default function Dashboard() {
  const { user } = useAuth();
  const [summary, setSummary] = useState(emptySummary);
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadDashboard = useCallback(async (showNotification = false) => {
    setLoading(true);
    try {
      const [summaryResponse, scansResponse] = await Promise.all([getSummary(), getRecentScans()]);
      setSummary(summaryResponse.data.data || emptySummary);
      setScans(scansResponse.data.data || []);
      if (showNotification) toast.success("Threat intelligence refreshed");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to load dashboard data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadDashboard(); }, [loadDashboard]);

  return <DashboardLayout>
    <div className="mx-auto w-full max-w-7xl">
      <DashboardHeader user={user} loading={loading} onRefresh={() => loadDashboard(true)} />
      <KPICards summary={summary} />
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.6fr_1fr]"><ThreatTrendChart scans={scans} /><ThreatDistributionChart summary={summary} /></div>
      <div className="mt-5"><QuickActions /></div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.35fr_1fr]"><RecentActivity scans={scans} /><ThreatFeed scans={scans} /></div>
    </div>
  </DashboardLayout>;
}

