import { useState, useEffect } from "react";
import SummaryCards from "../components/anomalies/SummaryCards";
import FilterBar from "../components/anomalies/FilterBar";
import AnomalyCard from "../components/anomalies/AnomalyCard";

function AnomaliesPage() {
  const [anomalies, setAnomalies] = useState([]);
  //console.log("DATA SET:", anomalies);
  const [activeFilter, setActiveFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  
  // FETCH FROM BACKEND
  useEffect(() => {
    fetch("http://127.0.0.1:8000/anomalies")
    
      .then((res) => res.json())
      .then((data) => {
        // Map backend fields → frontend format
        //console.log(data);
        
        const formattedData = data.map((item) => ({
          id: item.id,
          indicator: item.indicator,
          severity: item.severity,
          anomalyCategory: item.anomaly_category,
          period: item.period_label,
          change: `${item.change_value}%`,
          previousValue: item.previous_value,
          currentValue: item.current_value,
          status: item.status,
          questions: item.questions
            ?.sort((a, b) => a.question_order - b.question_order)
            .map((q) => q.question_text),
        }));

        setAnomalies(formattedData);
        setLoading(false);
      })
      
      .catch((err) => {
        console.error("Error fetching anomalies:", err);
        setLoading(false);
      });
  }, []);

  //  COUNTS
  const totalCount = anomalies.length;

  const triggeredCount = anomalies.filter(
    (item) => item.status === "Triggered"
  ).length;

  const pendingCount = anomalies.filter(
    (item) => item.status === "Pending"
  ).length;

  const completedCount = anomalies.filter(
    (item) => item.status === "Completed"
  ).length;

const handleEmailSent = (id, currentStatus) => {
  const updated = anomalies.map((item) => {
    if (item.id !== id) return item;

    if (currentStatus === "Triggered") {
      return {
        ...item,
        status: "Pending",
      };
    }

    if (currentStatus === "Completed") {
      return {
        ...item,
        emailSent: true,
      };
    }

    return item;
  });

  setAnomalies(updated);
};


  // 🔍 FILTER LOGIC
  const filteredAnomalies = anomalies.filter((item) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Critical") return item.severity === "Critical";
    if (activeFilter === "Warning") return item.severity === "Warning";
    if (activeFilter === "DTD") return item.anomalyCategory === "DTD";
    if (activeFilter === "MOM") return item.anomalyCategory === "MOM";
    if (activeFilter === "Triggered") return item.status === "Triggered";
    if (activeFilter === "Pending") return item.status === "Pending";
    if (activeFilter === "Completed") return item.status === "Completed";
    return true;
  });

  // STATUS UPDATE (Frontend only for now)
 const handleStatusChange = (id, newStatus) => {
  fetch(`http://127.0.0.1:8000/anomalies/${id}/status?status=${newStatus}`, {
    method: "PUT",
  })
    .then((res) => res.json())
    .then(() => {
      const updatedAnomalies = anomalies.map((item) =>
        item.id === id ? { ...item, status: newStatus } : item
      );
      setAnomalies(updatedAnomalies);
    })
    .catch((err) => console.error("Status update failed:", err));
};

  const filterButtons = [
    "All",
    "Critical",
    "Warning",
    "DTD",
    "MOM",
    "Triggered",
    "Pending",
    "Completed",
  ];

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-white">Anomaly Detection</h1>
        <p className="text-slate-400 mt-2">
          Review anomalies, generated investigative questions, and update action status.
        </p>
      </div>

      {/* LOADING STATE */}
      {loading ? (
        <div className="text-white text-center mt-10">Loading anomalies...</div>
      ) : (
        <>
          {/* SUMMARY */}
          <SummaryCards
            totalCount={totalCount}
            triggeredCount={triggeredCount}
            pendingCount={pendingCount}
            completedCount={completedCount}
          />

          {/* FILTERS */}
          <FilterBar
            filterButtons={filterButtons}
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
          />
          
          <p className="text-white">{anomalies.length}</p>
          {/* ANOMALY CARDS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredAnomalies.length === 0 ? (
              <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center">
                <h2 className="text-xl font-semibold text-white">
                  No anomalies found
                </h2>
                <p className="text-slate-400 mt-2">
                  Try selecting a different filter.
                </p>
              </div>
            ) : (
              filteredAnomalies.map((anomaly) => (
                <AnomalyCard
                key={anomaly.id}
                anomaly={anomaly}
                handleStatusChange={handleStatusChange}
                onEmailSent={handleEmailSent}
              />
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default AnomaliesPage;
