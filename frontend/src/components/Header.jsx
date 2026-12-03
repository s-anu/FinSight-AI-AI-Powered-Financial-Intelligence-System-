import { useLocation } from "react-router-dom";

function Header() {
  const location = useLocation();

  const pageTitle =
    location.pathname === "/dashboard" ? "Dashboard" : "Anomaly Detection";

  return (
    <header className="w-full h-20 bg-slate-950 border-b border-slate-800 flex items-center justify-between px-8">
      <div>
        <h2 className="text-2xl font-bold text-white">{pageTitle}</h2>
        <p className="text-sm text-slate-400">
          AI-powered financial monitoring and anomaly insights
        </p>
      </div>

      <div className="px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-400 text-sm border border-emerald-500/20">
        System Active
      </div>
    </header>
  );
}

export default Header;