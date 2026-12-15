/* ── Cash Flow bar chart ──────────────────────────────────── */
const CashFlowChart = ({ cashFlowData, currencySymbol }) => {
  const { months, chartMax, yLabels } = cashFlowData;

  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Cash Flow</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Monthly income vs. expenses (last 6 months)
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

      <div className="relative h-60 pt-2">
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

        {/* Bars */}
        <div className="absolute bottom-0 left-14 right-2 top-2 flex items-end justify-around">
          {months.map((item) => (
            <div
              key={item.month}
              className="group flex h-full w-12 flex-col items-center justify-end"
            >
              <div className="flex h-[calc(100%-24px)] items-end gap-1.5">
                <div
                  className="w-3.5 rounded-t-md bg-teal-600 transition-all duration-500 group-hover:bg-teal-700"
                  style={{
                    height: `${chartMax > 0 ? (item.income / chartMax) * 100 : 0}%`,
                    minHeight: item.income > 0 ? "4px" : "0",
                  }}
                  title={`Income: ${currencySymbol}${item.income}`}
                />
                <div
                  className="w-3.5 rounded-t-md bg-rose-400 transition-all duration-500 group-hover:bg-rose-500"
                  style={{
                    height: `${chartMax > 0 ? (item.expense / chartMax) * 100 : 0}%`,
                    minHeight: item.expense > 0 ? "4px" : "0",
                  }}
                  title={`Expense: ${currencySymbol}${item.expense}`}
                />
              </div>
              <span className="mt-2 h-4 text-[11px] font-medium text-slate-500">
                {item.month}
              </span>
            </div>
          ))}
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
const ChartsRow = ({ cashFlowData, categories, currencySymbol }) => (
  <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.9fr)]">
    <CashFlowChart
      cashFlowData={cashFlowData}
      currencySymbol={currencySymbol}
    />
    <CategoryBreakdown categories={categories} />
  </div>
);

export default ChartsRow;
