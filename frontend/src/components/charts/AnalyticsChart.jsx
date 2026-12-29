import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

export default function AnalyticsChart({ summary }) {

  const data = [
    {
      name: "Safe",
      value: summary.safe,
    },
    {
      name: "Phishing",
      value: summary.phishing,
    },
  ];

  return (

    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">

      <h2 className="text-xl font-semibold mb-6">

        Scan Distribution

      </h2>

      <div className="h-80">

        <ResponsiveContainer>

          <PieChart>

            <Pie
              data={data}
              dataKey="value"
              outerRadius={110}
            >

              <Cell fill="#22c55e"/>

              <Cell fill="#ef4444"/>

            </Pie>

            <Tooltip/>

          </PieChart>

        </ResponsiveContainer>

      </div>

    </div>

  );

}