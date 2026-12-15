import { CalendarDays, TrendingDown, Bell } from "lucide-react";

const RecurringSummary = ({ summary, fmt }) => {
  const { totalMonthly, activeCount, dueSoon } = summary;

  const now = new Date();
  const monthName = now.toLocaleString("en-US", { month: "long" });

  return (
    <div className="space-y-4">
      {/* Monthly total card */}
      <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="mb-3 flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
            <CalendarDays size={15} />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-800">
              Upcoming in {monthName}
            </p>
            <p className="text-[11px] text-slate-400">Projected monthly flow</p>
          </div>
        </div>

        <h2 className="text-2xl font-bold tracking-tight text-slate-900 tabular-nums">
          {fmt(totalMonthly)}
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          {activeCount} active rule{activeCount !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Due soon */}
      <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="flex items-center gap-2.5">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-lg ${
              dueSoon > 0
                ? "bg-amber-50 text-amber-600"
                : "bg-slate-100 text-slate-400"
            }`}
          >
            <Bell size={15} />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-800">Due Soon</p>
            <p className="text-[11px] text-slate-400">Next 7 days</p>
          </div>
        </div>
        <p
          className={`mt-3 text-2xl font-bold tabular-nums ${
            dueSoon > 0 ? "text-amber-600" : "text-slate-400"
          }`}
        >
          {dueSoon}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          {dueSoon === 0
            ? "No upcoming payments"
            : `${dueSoon} payment${dueSoon > 1 ? "s" : ""} coming up`}
        </p>
      </div>

      {/* Expense split */}
      <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="mb-2 flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 text-rose-500">
            <TrendingDown size={15} />
          </div>
          <p className="text-xs font-semibold text-slate-800">
            Monthly Expenses
          </p>
        </div>
        <p className="text-2xl font-bold text-rose-600 tabular-nums">
          {fmt(summary.totalExpense)}
        </p>
        <p className="mt-1 text-xs text-slate-400">From recurring bills</p>
      </div>
    </div>
  );
};

export default RecurringSummary;
