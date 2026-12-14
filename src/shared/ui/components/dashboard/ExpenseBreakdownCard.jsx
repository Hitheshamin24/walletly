import { useDashboard } from "../../../hooks/useDashboard";

const DOT_COLORS = [
  "bg-indigo-600",
  "bg-emerald-500",
  "bg-amber-500",
  "bg-rose-500",
  "bg-zinc-300",
];

const buildGradient = (slices) => {
  const colors = ["#4f46e5", "#10b981", "#f59e0b", "#f43f5e", "#d4d4d8"];
  let deg = 0;
  const parts = slices.map(([, amount], i) => {
    const color = colors[i] ?? "#d4d4d8";
    return { color, amount };
  });
  const total = parts.reduce((s, p) => s + p.amount, 0) || 1;
  const segments = parts.map((p) => {
    const start = deg;
    const end = deg + (p.amount / total) * 360;
    deg = end;
    return `${p.color} ${start.toFixed(1)}deg ${end.toFixed(1)}deg`;
  });
  return `conic-gradient(${segments.join(", ")})`;
};

const ExpenseBreakdownCard = () => {
  const { expenseBreakdown, fmt } = useDashboard();
  const { categories, total } = expenseBreakdown;

  const isEmpty = categories.length === 0;

  return (
    <div className="rounded-xl border border-zinc-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(24,24,27,0.04)]">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-zinc-900">
          Expense Breakdown
        </h3>
        <p className="mt-0.5 text-xs text-zinc-500">Top categories this month</p>
      </div>

      {isEmpty ? (
        <div className="flex flex-col items-center justify-center gap-2 py-8 text-zinc-400">
          <div className="h-24 w-24 rounded-full border-4 border-dashed border-zinc-200" />
          <p className="mt-1 text-xs font-medium text-zinc-500">
            No expenses this month
          </p>
        </div>
      ) : (
        <>
          <div className="flex justify-center py-2">
            <div
              className="relative h-36 w-36 rounded-full"
              style={{ background: buildGradient(categories) }}
            >
              <div className="absolute inset-5 flex flex-col items-center justify-center rounded-full bg-white shadow-inner">
                <span className="text-[11px] font-medium text-zinc-400">
                  Total
                </span>
                <strong className="text-base font-bold text-zinc-900 tabular-nums">
                  {fmt(total)}
                </strong>
              </div>
            </div>
          </div>

          <div className="mt-4 space-y-2.5">
            {categories.map(([name, amount], index) => {
              const pct = total > 0 ? ((amount / total) * 100).toFixed(0) : 0;
              return (
                <div
                  key={name}
                  className="flex items-center justify-between text-xs"
                >
                  <span className="flex items-center gap-2 capitalize text-zinc-600">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${DOT_COLORS[index] ?? "bg-zinc-300"}`}
                    />
                    {name}
                  </span>
                  <div className="flex items-center gap-2 tabular-nums">
                    <span className="text-zinc-400">{fmt(amount)}</span>
                    <span className="w-8 text-right font-semibold text-zinc-700">
                      {pct}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

export default ExpenseBreakdownCard;
