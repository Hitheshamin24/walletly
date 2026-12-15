import { TrendingUp, TrendingDown } from "lucide-react";
import { useSelector } from "react-redux";
import { useMemo } from "react";

const getMonthKey = (dateStr) => {
  if (!dateStr) return null;
  if (dateStr.includes("-")) {
    const [y, m] = dateStr.split("-");
    return `${y}-${m}`;
  }
  const [, m, y] = dateStr.split("/");
  return `${y}-${m.padStart(2, "0")}`;
};

const CATEGORY_COLORS = [
  "#0d9488",
  "#2563eb",
  "#7c3aed",
  "#d97706",
  "#e11d48",
  "#16a34a",
  "#0284c7",
];

const CategorySection = ({ fmt }) => {
  const { transactions } = useSelector((s) => s.transactions);

  const now = new Date();
  const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;

  const { incomeByCategory, expenseByCategory, totalIncome, totalExpense } =
    useMemo(() => {
      const incMap = {};
      const expMap = {};
      let totalIncome = 0;
      let totalExpense = 0;

      transactions.forEach((t) => {
        if (getMonthKey(t.transactionDate) !== thisMonth) return;
        const amt = Number(t.amount ?? 0);
        const cat = t.transactionCategory || "Other";

        if (t.transactionType === "income") {
          incMap[cat] = (incMap[cat] ?? 0) + amt;
          totalIncome += amt;
        } else if (t.transactionType === "expense") {
          expMap[cat] = (expMap[cat] ?? 0) + amt;
          totalExpense += amt;
        }
      });

      const incomeByCategory = Object.entries(incMap)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
      const expenseByCategory = Object.entries(expMap)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

      return { incomeByCategory, expenseByCategory, totalIncome, totalExpense };
    }, [transactions, thisMonth]);

  const monthLabel = now.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const renderRows = (rows, total) =>
    rows.length === 0 ? (
      <p className="py-6 text-center text-xs text-slate-400">
        No transactions recorded this month
      </p>
    ) : (
      rows.map(([name, amount], i) => {
        const pct = total > 0 ? Math.round((amount / total) * 100) : 0;
        return (
          <div key={name} className="flex items-center gap-3">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{
                backgroundColor: CATEGORY_COLORS[i % CATEGORY_COLORS.length],
              }}
            />
            <div className="min-w-0 flex-1">
              <div className="mb-1 flex justify-between text-xs">
                <span className="truncate font-medium capitalize text-slate-700">
                  {name}
                </span>
                <span className="ml-2 shrink-0 font-semibold text-slate-800 tabular-nums">
                  {fmt(amount)}
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${pct}%`,
                    backgroundColor:
                      CATEGORY_COLORS[i % CATEGORY_COLORS.length],
                  }}
                />
              </div>
            </div>
            <span className="w-9 shrink-0 text-right text-xs font-medium text-slate-400 tabular-nums">
              {pct}%
            </span>
          </div>
        );
      })
    );

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      {/* Income */}
      <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="mb-1 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp size={15} className="text-teal-600" />
            <h2 className="text-sm font-semibold text-slate-900">
              Income by Category
            </h2>
          </div>
          <span className="text-xs text-slate-400">{monthLabel}</span>
        </div>
        <p className="mb-4 text-2xl font-bold text-teal-600 tabular-nums">
          {fmt(totalIncome)}
        </p>
        <div className="space-y-3.5">
          {renderRows(incomeByCategory, totalIncome)}
        </div>
      </div>

      {/* Expenses */}
      <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="mb-1 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingDown size={15} className="text-rose-500" />
            <h2 className="text-sm font-semibold text-slate-900">
              Expenses by Category
            </h2>
          </div>
          <span className="text-xs text-slate-400">{monthLabel}</span>
        </div>
        <p className="mb-4 text-2xl font-bold text-rose-500 tabular-nums">
          {fmt(totalExpense)}
        </p>
        <div className="space-y-3.5">
          {renderRows(expenseByCategory, totalExpense)}
        </div>
      </div>
    </div>
  );
};

export default CategorySection;
