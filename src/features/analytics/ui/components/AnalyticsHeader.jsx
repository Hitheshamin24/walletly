const PERIODS = ["Weekly", "Monthly", "Yearly"];

const AnalyticsHeader = ({ period = "Monthly", onPeriodChange }) => {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Analytics &amp; Reports
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Inspect spending velocity, category trends, and account allocation.
        </p>
      </div>

      {/* Period selector */}
      <div className="inline-flex self-start rounded-xl border border-slate-200/80 bg-white p-1 shadow-2xs sm:self-auto">
        {PERIODS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onPeriodChange?.(item)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              period === item
                ? "bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-600/15"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AnalyticsHeader;
