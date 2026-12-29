export default function StatCard({
    title,
    value,
    color = "text-cyan-400",
}) {
    return (
        <div className="rounded-xl bg-slate-800 p-6 shadow-lg border border-slate-700">
            <h3 className="text-slate-400 text-sm">
                {title}
            </h3>

            <p className={`mt-3 text-3xl font-bold ${color}`}>
                {value}
            </p>
        </div>
    );
}