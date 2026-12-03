import { NavLink } from "react-router-dom";

function Sidebar() {
  const navLinkClass = ({ isActive }) =>
    `block px-4 py-3 rounded-xl transition font-medium ${
      isActive
        ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/20"
        : "text-slate-300 hover:bg-slate-800 hover:text-white"
    }`;

  return (
    <aside className="w-64 min-h-screen bg-slate-950 border-r border-slate-800 p-6">
      {/* Logo + Brand */}
      <div className="mb-10 flex items-center gap-3">
      <div className="h-11 w-11 rounded-2xl bg-cyan-500/15 border border-cyan-500/20 flex items-center justify-center">
          <img
            src="/finsight_ai_logo.png"
            alt="FinSight AI Logo"
            className="h-7 w-7 object-contain"
          />
        </div>

        <div>
          <h1 className="text-xl font-bold text-white">FinSight AI</h1>
          <p className="text-sm text-slate-400">
            Financial Monitoring
          </p>
        </div>
      </div>

      {/* Navigation Label */}
      <div className="mb-4">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
          Navigation
        </p>
      </div>

      {/* Navigation */}
      <nav className="space-y-3">
        <NavLink to="/dashboard" className={navLinkClass}>
          Dashboard
        </NavLink>

        <NavLink to="/anomalies" className={navLinkClass}>
          Anomaly Detection
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;