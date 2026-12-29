export default function ResultCard({ result }) {

    if (!result) return null;

    const phishing = result.prediction === "Phishing";

    return (

        <div
            className={`mt-8 rounded-xl border p-6 ${
                phishing
                    ? "border-red-500 bg-red-950/40"
                    : "border-green-500 bg-green-950/40"
            }`}
        >

            <h2 className="text-2xl font-bold">

                {phishing
                    ? "🚨 Phishing Detected"
                    : "✅ Safe Message"}

            </h2>

            <p className="mt-4">

                Confidence:

                <strong>

                    {" "}
                    {result.confidence}%

                </strong>

            </p>

            <p className="mt-2">

                Risk Score:

                <strong>

                    {" "}
                    {result.risk_score}

                </strong>

            </p>

            <div className="mt-5">

                <h3 className="font-semibold">

                    Risk Factors

                </h3>

                <ul className="mt-2 list-disc pl-5">

                    {result.risk_factors.map((risk, index) => (

                        <li key={index}>

                            {risk}

                        </li>

                    ))}

                </ul>

            </div>

        </div>

    );

}