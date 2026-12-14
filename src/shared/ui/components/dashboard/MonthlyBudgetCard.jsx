import { useDashboard } from "../../../hooks/useDashboard";
import { useBudgetHook } from "../../../../features/budget/hooks/useBudgetHook";
import { useNavigate } from "react-router";
import { ArrowRight } from "lucide-react";

const MonthlyBudgetCard = () => {
  const { fmt } = useDashboard();
  const { budgets } = useBudgetHook();
  const navigate = useNavigate();

  const now = new Date();
  const monthLabel = now.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const totalLimit = budgets.reduce((s, b) => s + Number(b.limit), 0);
  const totalSpent = budgets.reduce((s, b) => s + b.spent, 0);
  const hasBudgets = budgets.length > 0;
  const isOver = totalSpent > totalLimit;
  const percent =
    totalLimit > 0 ? Math.min((totalSpent / totalLimit) * 100, 100).toFixed(1) : 0;

  return (
    <div className="rounded-xl border border-zinc-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(24,24,27,0.04)]">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-zinc-900">
            Monthly Budget
          </h3>
          <p className="mt-0.5 text-xs text-zinc-500">{monthLabel}</p>
        </div>
        {hasBudgets && (
          <button
            onClick={() => navigate("/main/budgets")}
            className="text-xs font-semibold text-indigo-600 hover:underline"
          >
            Manage
          </button>
        )}
      </div>

      {!hasBudgets ? (
        <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-zinc-200 bg-zinc-50/50 px-4 py-6 text-center">
          <p className="text-xs font-semibold text-zinc-600">No budgets set</p>
          <p className="text-xs text-zinc-400">
            Set category budgets to monitor monthly spending
          </p>
          <button
            onClick={() => navigate("/main/budgets")}
            className="mt-1 flex items-center gap-1.5 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
          >
            Set Budgets <ArrowRight size={12} />
          </button>
        </div>
      ) : (
        <>
          <div className="mb-2 flex items-baseline justify-between tabular-nums">
            <span className="text-xl font-bold text-zinc-900">
              {fmt(totalSpent)}
            </span>
            <span className="text-xs text-zinc-500">of {fmt(totalLimit)}</span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-zinc-100">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isOver
                  ? "bg-rose-500"
                  : Number(percent) >= 75
                    ? "bg-amber-500"
                    : "bg-indigo-600"
              }`}
              style={{ width: `${percent}%` }}
            />
          </div>

          <div className="mt-2 flex justify-between text-xs tabular-nums">
            <span className="text-zinc-500">{percent}% used</span>
            {isOver ? (
              <span className="font-semibold text-rose-600">
                {fmt(totalSpent - totalLimit)} over
              </span>
            ) : (
              <span className="font-semibold text-emerald-600">
                {fmt(totalLimit - totalSpent)} left
              </span>
            )}
          </div>

          <div className="mt-4 space-y-2 border-t border-zinc-100 pt-3">
            {budgets.slice(0, 3).map((b) => (
              <div key={b.id} className="flex items-center gap-2.5 text-xs">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: b.color ?? "#4f46e5" }}
                />
                <span className="min-w-0 flex-1 truncate capitalize text-zinc-600">
                  {b.category}
                </span>
                <span
                  className={`font-semibold tabular-nums ${
                    b.isOver ? "text-rose-600" : "text-zinc-700"
                  }`}
                >
                  {b.percentage}%
                </span>
              </div>
            ))}
            {budgets.length > 3 && (
              <button
                onClick={() => navigate("/main/budgets")}
                className="pt-1 text-xs font-semibold text-indigo-600 hover:underline"
              >
                +{budgets.length - 3} more categories →
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default MonthlyBudgetCard;
