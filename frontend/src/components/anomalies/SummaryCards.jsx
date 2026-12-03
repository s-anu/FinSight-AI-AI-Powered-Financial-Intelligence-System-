function SummaryCards({ totalCount,triggeredCount, pendingCount, completedCount }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4">

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
        <p className="text-sm text-slate-400">Total Anomalies</p>
        <h2 className="text-3xl font-bold text-white-400 mt-3">
          {totalCount}
        </h2>
      </div>


      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
        <p className="text-sm text-slate-400">Triggered Anomalies</p>
        <h2 className="text-3xl font-bold text-cyan-400 mt-3">
          {triggeredCount}
        </h2>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
        <p className="text-sm text-slate-400">Pending</p>
        <h2 className="text-3xl font-bold text-yellow-400 mt-3">
          {pendingCount}
        </h2>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
        <p className="text-sm text-slate-400">Completed</p>
        <h2 className="text-3xl font-bold text-emerald-400 mt-3">
          {completedCount}
        </h2>
      </div>
    </div>
  );
}

export default SummaryCards;