function FilterBar({ filterButtons, activeFilter, setActiveFilter }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <div className="flex flex-wrap gap-3">
        {filterButtons.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-2 rounded-full border transition ${
              activeFilter === filter
                ? "bg-cyan-500/20 text-cyan-400 border-cyan-500/20"
                : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>
    </div>
  );
}

export default FilterBar;