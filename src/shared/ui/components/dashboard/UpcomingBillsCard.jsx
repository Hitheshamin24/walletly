import { CalendarDays, ArrowRight, AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router";
import { useDashboard } from "../../../hooks/useDashboard";
import { useRecurringHook } from "../../../../features/recurring/hooks/useRecurringHook";

const UpcomingBillsCard = () => {
  const navigate = useNavigate();
  const { fmt } = useDashboard();
  const { items } = useRecurringHook();

  const upcoming = [...items]
    .filter((r) => !r.paused)
    .sort((a, b) => new Date(a.nextDate) - new Date(b.nextDate))
    .slice(0, 4);

  return (
    <div className="rounded-xl border border-zinc-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(24,24,27,0.04)]">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-zinc-900">
            Upcoming Bills
          </h3>
          <p className="mt-0.5 text-xs text-zinc-500">Next 30 days</p>
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-50 text-zinc-400">
          <CalendarDays size={15} />
        </div>
      </div>

      {upcoming.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-zinc-200 bg-zinc-50/50 px-4 py-6 text-center">
          <CalendarDays size={22} className="text-zinc-300" />
          <p className="text-xs font-semibold text-zinc-600">
            No upcoming bills
          </p>
          <button
            onClick={() => navigate("/main/recurring")}
            className="mt-1 flex items-center gap-1.5 rounded-lg bg-zinc-100 px-3 py-1.5 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-200"
          >
            Set up Recurring <ArrowRight size={12} />
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {upcoming.map((bill) => (
            <div
              key={bill.id}
              className={`flex items-center justify-between rounded-lg border px-3 py-2.5 ${
                bill.isOverdue
                  ? "border-rose-200/80 bg-rose-50/70"
                  : bill.isDueSoon
                    ? "border-amber-200/80 bg-amber-50/70"
                    : "border-zinc-100 bg-zinc-50/70"
              }`}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                {(bill.isOverdue || bill.isDueSoon) && (
                  <AlertTriangle
                    size={13}
                    className={
                      bill.isOverdue
                        ? "shrink-0 text-rose-500"
                        : "shrink-0 text-amber-500"
                    }
                  />
                )}
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-zinc-800">
                    {bill.name}
                  </p>
                  <p
                    className={`mt-0.5 text-[11px] ${
                      bill.isOverdue
                        ? "font-medium text-rose-600"
                        : "text-zinc-400"
                    }`}
                  >
                    {bill.isOverdue ? "Overdue · " : ""}
                    {bill.nextDateFormatted}
                    {!bill.isOverdue && ` · ${bill.daysUntil}d`}
                  </p>
                </div>
              </div>
              <span
                className={`shrink-0 text-xs font-semibold tabular-nums ${
                  bill.type === "income" ? "text-emerald-600" : "text-zinc-800"
                }`}
              >
                {bill.type === "income" ? "+" : "-"}
                {fmt(bill.amount)}
              </span>
            </div>
          ))}

          <button
            onClick={() => navigate("/main/recurring")}
            className="flex w-full items-center justify-center gap-1 pt-1 text-xs font-semibold text-indigo-600 hover:underline"
          >
            View all scheduled <ArrowRight size={12} />
          </button>
        </div>
      )}
    </div>
  );
};

export default UpcomingBillsCard;
