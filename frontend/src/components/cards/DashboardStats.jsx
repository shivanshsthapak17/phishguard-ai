import {
  Shield,
  ShieldAlert,
  ShieldCheck,
  Activity,
} from "lucide-react";

const cards = [
  {
    title: "Total Scans",
    key: "total_scans",
    icon: Activity,
    color: "text-cyan-400",
  },
  {
    title: "Phishing",
    key: "phishing",
    icon: ShieldAlert,
    color: "text-red-400",
  },
  {
    title: "Safe",
    key: "safe",
    icon: ShieldCheck,
    color: "text-green-400",
  },
  {
    title: "Threat Rate",
    key: "rate",
    icon: Shield,
    color: "text-yellow-400",
  },
];

export default function DashboardStats({ summary }) {
  const rate =
    summary.total_scans > 0
      ? Math.round(
          (summary.phishing / summary.total_scans) * 100
        )
      : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
      {cards.map(({ title, key, icon: Icon, color }) => (
        <div
          key={title}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-6"
        >
          <div className="flex justify-between items-center">

            <div>

              <p className="text-slate-400 text-sm">
                {title}
              </p>

              <h2 className="text-3xl font-bold mt-2">

                {key === "rate"
                  ? `${rate}%`
                  : summary[key]}

              </h2>

            </div>

            <Icon
              size={34}
              className={color}
            />

          </div>
        </div>
      ))}
    </div>
  );
}