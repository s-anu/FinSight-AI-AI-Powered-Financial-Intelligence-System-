function DashboardPage() {
  const powerBIEmbedUrl = "https://app.powerbi.com/view?r=eyJrIjoiNjFhMjYxZTAtNzYxMC00NGE1LTk2N2EtMDM2ZThlODc5MDgzIiwidCI6ImM2ZTU0OWIzLTVmNDUtNDAzMi1hYWU5LWQ0MjQ0ZGM1YjJjNCJ9";

  return (
    <div className="space-y-8">
      {/* Page Heading */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-slate-400 mt-2">
            View business performance, key financial KPIs, and trends in one place.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900 px-4 py-3">
            <p className="text-xs text-slate-500">Report Source</p>
            <p className="text-sm font-medium text-white mt-1">Power BI</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 px-4 py-3">
            <p className="text-xs text-slate-500">Last Refreshed</p>
            <p className="text-sm font-medium text-white mt-1">Today</p>
          </div>
        </div>
      </div>

      {/* Quick Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm text-slate-400">Dashboard Status</p>
          <h2 className="text-2xl font-bold text-cyan-400 mt-3">Active</h2>
          <p className="text-sm text-slate-500 mt-2">
            Your financial monitoring dashboard is embedded and available.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm text-slate-400">Insights Coverage</p>
          <h2 className="text-2xl font-bold text-emerald-400 mt-3">
            Revenue, Margin, COGS
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Key business KPIs are available for anomaly review and analysis.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm text-slate-400">Monitoring Scope</p>
          <h2 className="text-2xl font-bold text-yellow-400 mt-3">DTD & MOM</h2>
          <p className="text-sm text-slate-500 mt-2">
            Daily and month-over-month anomaly tracking is enabled.
          </p>
        </div>
      </div>

      {/* Dashboard Embed Section */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4 md:p-6">
        <div className="mb-4">
          <h2 className="text-xl font-semibold text-white">Financial Dashboard</h2>
          <p className="text-slate-400 text-sm mt-1">
            Embedded Power BI report for financial performance monitoring.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 min-h-[500px]">
          <iframe
            title="Power BI Dashboard"
            src={powerBIEmbedUrl}
            className="w-full h-[75vh]"
            frameBorder="0"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;