import { useState } from "react";

/* ── Cash Flow bar chart ──────────────────────────────────── */
const CashFlowChart = ({ cashFlowData, currencySymbol, fmt, period = "Monthly" }) => {
  const { months, chartMax, yLabels } = cashFlowData;
  const [hoveredKey, setHoveredKey] = useState(null);

  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            {period} Cash Flow
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Hover a bar group for exact inflow, outflow &amp; net figures
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-teal-600" />
            Income
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-rose-400" />
            Expenses
          </span>
        </div>
      </div>

      <div className="relative h-64 pt-2">
        {/* Grid lines */}
        <div className="absolute inset-0 bottom-6 flex flex-col justify-between">
          {yLabels.map((value) => (
            <div key={value} className="flex items-center gap-3">
              <span className="w-12 text-right text-[11px] text-slate-400 tabular-nums">
                {value === 0
                  ? `${currencySymbol}0`
                  : `${currencySymbol}${value >= 1000 ? `${(value / 1000).toFixed(1)}k` : value}`}
              </span>
              <div className="h-px flex-1 border-t border-dashed border-slate-100" />
            </div>
          ))}
        </div>

        {/* Bars with hover tooltips */}
        <div className="absolute bottom-0 left-14 right-2 top-2 flex items-end justify-around">
          {months.map((item) => {
            const isHovered = hoveredKey === item.key;
            const net = item.income - item.expense;
            return (
              <div
                key={item.key}
                onMouseEnter={() => setHoveredKey(item.key)}
                onMouseLeave={() => setHoveredKey(null)}
                className={`relative flex h-full w-16 flex-col items-center justify-end rounded-lg px-1 transition ${
                  isHovered ? "bg-slate-50/90" : ""
                }`}
              >
                {isHovered && (
                  <div className="pointer-events-none absolute -top-2 z-20 w-40 -translate-y-full rounded-xl border border-slate-800 bg-slate-950 p-2.5 text-[11px] text-white shadow-xl">
                    <p className="mb-1.5 font-semibold text-slate-200">
                      {item.month}
                    </p>
                    <div className="space-y-1 tabular-nums">
                      <div className="flex justify-between">
                        <span className="text-teal-400">Income</span>
                        <span className="font-semibold">
                          {fmt ? fmt(item.income) : `${currencySymbol}${item.income}`}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-rose-400">Expense</span>
                        <span className="font-semibold">
                          {fmt ? fmt(item.expense) : `${currencySymbol}${item.expense}`}
                        </span>
                      </div>
                      <div className="flex justify-between border-t border-slate-800 pt-1">
                        <span className="text-slate-400">Net</span>
                        <span
                          className={`font-bold ${
                            net >= 0 ? "text-emerald-400" : "text-rose-400"
                          }`}
                        >
                          {net >= 0 ? "+" : ""}
                          {fmt ? fmt(net) : `${currencySymbol}${net}`}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex h-[calc(100%-24px)] items-end gap-1.5">
                  <div
                    className={`w-3.5 rounded-t-md transition-all duration-300 ${
                      isHovered ? "bg-teal-500" : "bg-teal-600"
                    }`}
                    style={{
                      height: `${chartMax > 0 ? (item.income / chartMax) * 100 : 0}%`,
                      minHeight: item.income > 0 ? "4px" : "0",
                    }}
                  />
                  <div
                    className={`w-3.5 rounded-t-md transition-all duration-300 ${
                      isHovered ? "bg-rose-500" : "bg-rose-400"
                    }`}
                    style={{
                      height: `${chartMax > 0 ? (item.expense / chartMax) * 100 : 0}%`,
                      minHeight: item.expense > 0 ? "4px" : "0",
                    }}
                  />
                </div>
                <span
                  className={`mt-2 h-4 truncate text-[11px] font-medium ${
                    isHovered ? "font-semibold text-slate-900" : "text-slate-500"
                  }`}
                >
                  {item.month}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ── Category breakdown bars ──────────────────────────────── */
const CategoryBreakdown = ({ categories }) => (
  <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
    <div className="mb-5">
      <h2 className="text-base font-semibold text-slate-900">
        Category vs. Last Month
      </h2>
      <p className="mt-0.5 text-xs text-slate-500">
        Month-over-month spending comparison
      </p>
    </div>

    <div className="space-y-4">
      {categories.length === 0 ? (
        <div className="flex items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50/50 py-14 text-xs text-slate-400">
          No expenses recorded this month
        </div>
      ) : (
        categories.map((category) => (
          <div key={category.name}>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="truncate font-semibold capitalize text-slate-700">
                {category.name}
              </span>
              <span className="font-bold text-slate-800 tabular-nums">
                {category.amount}
              </span>
            </div>
            <div className="mb-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full transition-all duration-500 ${category.color}`}
                style={{ width: `${category.percentage}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px]">
              <span className="text-slate-400 tabular-nums">
                {category.percentage}% of total
              </span>
              <span
                className={`font-medium ${
                  category.changeType === "higher"
                    ? "text-rose-500"
                    : category.changeType === "lower"
                      ? "text-teal-600"
                      : "text-slate-400"
                }`}
              >
                {category.changeText}
              </span>
            </div>
          </div>
        ))
      )}
    </div>
  </div>
);

/* ── Charts row (cash flow + category) ───────────────────── */
const ChartsRow = ({ cashFlowData, categories, currencySymbol, fmt, period }) => (
  <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.9fr)]">
    <CashFlowChart
      cashFlowData={cashFlowData}
      currencySymbol={currencySymbol}
      fmt={fmt}
      period={period}
    />
    <CategoryBreakdown categories={categories} />
  </div>
);

export default ChartsRow;
