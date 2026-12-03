function AnomalyCard({ anomaly, handleStatusChange, onEmailSent }) {
  const getSeverityStyles = (severity) => {
    if (severity === "Critical") {
      return "bg-red-500/10 text-red-400 border border-red-500/20";
    }
    return "bg-amber-500/10 text-amber-400 border border-amber-500/20";
  };

  const getStatusStyles = (status) => {
    switch (status) {
      case "New":
        return "text-slate-400";
      case "Triggered":
        return "text-cyan-400";
      case "Pending":
        return "text-yellow-400";
      case "Completed":
        return "text-emerald-400";
      default:
        return "text-white";
    }
  };

  // Workflow dropdown logic
  const getAvailableStatuses = (status) => {
    switch (status) {
      case "New":
        return ["Triggered"];
      case "Triggered":
        return []; // Email first before moving to Pending
      case "Pending":
        return ["Completed"];
      case "Completed":
        return []; // Final email only
      default:
        return [];
    }
  };

  // Email button enabled only in Triggered or Completed
  const isEmailEnabled =
    anomaly.status === "Triggered" || anomaly.status === "Completed";

  const isEmailDisabled = anomaly.emailSent;

  const handleSendEmail = (id) => {
  fetch(`http://127.0.0.1:8000/anomalies/${id}/send-email`, {
    method: "POST",
  })
    .then(async (res) => {
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.detail || "Email failed");
      }

      alert("Email sent!");

      if (onEmailSent) {
        onEmailSent(id, anomaly.status);
      }
    })
    .catch((err) => {
      console.error(err);
      alert(err.message);
    });
};

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-xl font-semibold text-white">
              {anomaly.indicator}
            </h2>

            <span
              className={`px-3 py-1 rounded-full text-sm ${getSeverityStyles(
                anomaly.severity
              )}`}
            >
              {anomaly.severity}
            </span>

            <span className="px-3 py-1 rounded-full text-sm bg-slate-800 text-slate-300 border border-slate-700">
              {anomaly.anomalyCategory}
            </span>
          </div>

          <p className={`text-sm font-medium ${getStatusStyles(anomaly.status)}`}>
            Status: {anomaly.status}
          </p>
        </div>

        {/* Values */}
        <div className="grid grid-cols-2 gap-3">
          <ValueBox label="Period / Date" value={anomaly.period} />
          <ValueBox label="Change" value={anomaly.change} />
          <ValueBox label="Previous" value={anomaly.previousValue} />
          <ValueBox label="Current" value={anomaly.currentValue} />
        </div>

        {/* Questions */}
        <div>
          <p className="text-slate-400 text-sm mb-3">LLM Generated Questions</p>

          <div className="rounded-2xl border border-slate-700 bg-slate-800/50 p-3 max-h-44 overflow-y-auto space-y-2">
            {anomaly.questions.map((question, index) => (
              <div
                key={index}
                className="rounded-xl border border-slate-700 bg-slate-900/60 p-3 text-sm text-slate-200"
              >
                <span className="text-cyan-400 font-medium">Q{index + 1}.</span>{" "}
                {question}
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <select
            value={anomaly.status}
            onChange={(e) => handleStatusChange(anomaly.id, e.target.value)}
            disabled={getAvailableStatuses(anomaly.status).length === 0}
            className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white outline-none"
          >
            <option value={anomaly.status}>{anomaly.status}</option>

            {getAvailableStatuses(anomaly.status).map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <button
            disabled={!isEmailEnabled || isEmailDisabled}
            onClick={() => handleSendEmail(anomaly.id)}
            className={`px-4 py-2.5 rounded-xl font-medium transition ${
              !isEmailEnabled || isEmailDisabled
                ? "bg-gray-600 cursor-not-allowed text-gray-300"
                : "bg-cyan-500 hover:bg-cyan-400 text-slate-950"
            }`}
          >
            Send Email
          </button>
        </div>
      </div>
    </div>
  );
}

// Reusable Value Box Component
function ValueBox({ label, value }) {
  return (
    <div className="rounded-xl bg-slate-800/70 border border-slate-700 p-3">
      <p className="text-slate-500 text-sm">{label}</p>
      <p className="text-white mt-2 font-medium">{value}</p>
    </div>
  );
}

export default AnomalyCard;