export default function RecentScansTable({ scans }) {

  return (

    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <h2 className="text-xl font-semibold mb-6">

        Recent Scans

      </h2>

      <table className="w-full">

        <thead>

          <tr className="text-left text-slate-400 border-b border-slate-800">

            <th className="pb-3">Type</th>

            <th className="pb-3">Prediction</th>

            <th className="pb-3">Confidence</th>

          </tr>

        </thead>

        <tbody>

          {scans.map((scan) => (

            <tr
              key={scan.id}
              className="border-b border-slate-800"
            >

              <td className="py-4">

                {scan.scan_type}

              </td>

              <td>

                <span
                  className={
                    scan.prediction === "Phishing"
                      ? "text-red-400"
                      : "text-green-400"
                  }
                >
                  {scan.prediction}
                </span>

              </td>

              <td>

                {Math.round(scan.confidence)}%

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}