import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import DashboardLayout from "../layouts/DashboardLayout";

import AnalyticsHeader from "../components/analytics/AnalyticsHeader";
import AnalyticsKPICards from "../components/analytics/AnalyticsKPICards";
import ThreatDistributionChart from "../components/analytics/ThreatDistributionChart";
import ScanTypeChart from "../components/analytics/ScanTypeChart";
import RecentThreatsTable from "../components/analytics/RecentThreatsTable";
import LoadingAnalytics from "../components/analytics/LoadingAnalytics";

import {
  getSummary,
  getRecentScans,
} from "../services/analyticsService";

const emptySummary = {
  total_scans: 0,
  phishing: 0,
  safe: 0,
  avg_risk_score: 0,
};

export default function Analytics() {
  const [summary, setSummary] = useState(emptySummary);
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, []);

  async function loadAnalytics() {
    try {
      setLoading(true);

      const [summaryRes, scansRes] = await Promise.all([
        getSummary(),
        getRecentScans(),
      ]);

      setSummary(summaryRes.data.data);
      setScans(scansRes.data.data);
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Failed to load analytics."
      );
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <DashboardLayout>
        <LoadingAnalytics />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <AnalyticsHeader />

      <AnalyticsKPICards summary={summary} />

      <div className="grid xl:grid-cols-2 gap-6">
        <ThreatDistributionChart summary={summary} />
        <ScanTypeChart scans={scans} />
      </div>

      <RecentThreatsTable scans={scans} />
    </DashboardLayout>
  );
}