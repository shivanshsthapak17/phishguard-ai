export default function LoadingAnalytics() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-12 w-64 rounded bg-slate-800" />

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-36 rounded-2xl bg-slate-800"
          />
        ))}
      </div>

      <div className="grid xl:grid-cols-2 gap-6">
        <div className="h-96 rounded-2xl bg-slate-800" />
        <div className="h-96 rounded-2xl bg-slate-800" />
      </div>

      <div className="h-96 rounded-2xl bg-slate-800" />
    </div>
  );
}