import { BarChart3 } from "lucide-react";
import { useDashboard } from "../../../hooks/useDashboard";

const CashFlowCard = () => {
  const { cashFlow, fmt, currencySymbol } = useDashboard();

  const maxValue = Math.max(
    ...cashFlow.map((m) => Math.max(m.income, m.expense)),
    1,
  );

  const yLabels = [maxValue, maxValue * 0.75, maxValue * 0.5, maxValue * 0.25, 0];

  const fmtY = (v) => {
    if (v === 0) return `${currencySymbol}0`;
    if (v >= 1000) return `${currencySymbol}${(v / 1000).toFixed(1)}k`;
    return `${currencySymbol}${Math.round(v)}`;
  };

  const isEmpty = cashFlow.every((m) => m.income === 0 && m.expense === 0);
  const totalIn = cashFlow.reduce((s, m) => s + m.income, 0);
  const totalOut = cashFlow.reduce((s, m) => s + m.expense, 0);

  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-900">Cash Flow</h3>
          <p className="mt-0.5 text-xs text-slate-500">
            6-month income vs. expense performance
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 text-xs text-slate-600">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-teal-600" />
              Income{" "}
              <span className="font-semibold text-slate-800 tabular-nums">
                {fmt(totalIn)}
              </span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-rose-400" />
              Expenses{" "}
              <span className="font-semibold text-slate-800 tabular-nums">
                {fmt(totalOut)}
              </span>
            </span>
          </div>
          <span className="hidden rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600 sm:inline-block">
            Last 6 Months
          </span>
        </div>
      </div>

      {isEmpty ? (
        <div className="flex h-60 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-slate-200 bg-slate-50/50 text-slate-400">
          <BarChart3 size={28} className="text-slate-300" />
          <p className="text-sm font-medium text-slate-600">No cash flow data yet</p>
          <p className="text-xs text-slate-400">
            Add income or expense transactions to visualize monthly trends
          </p>
        </div>
      ) : (
        <div className="relative h-60 pt-2">
          {/* Y-axis grid lines */}
          <div className="absolute inset-0 bottom-6 flex flex-col justify-between">
            {yLabels.map((value, i) => (
              <div key={i} className="flex items-center gap-3 text-[11px] text-slate-400">
                <span className="w-12 text-right tabular-nums">{fmtY(value)}</span>
                <div className="h-px flex-1 border-t border-dashed border-slate-100" />
              </div>
            ))}
          </div>

          {/* Bars */}
          <div className="absolute bottom-0 left-14 right-0 top-2 flex items-end justify-around">
            {cashFlow.map((item) => (
              <div
                key={item.month}
                className="group flex h-full w-14 flex-col items-center justify-end"
              >
                <div className="flex h-[calc(100%-24px)] items-end gap-1.5">
                  <div
                    className="w-3.5 rounded-t-md bg-teal-600 transition-all duration-500 group-hover:bg-teal-700"
                    style={{
                      height: `${(item.income / maxValue) * 100}%`,
                      minHeight: item.income > 0 ? "4px" : "0",
                    }}
                    title={`Income: ${fmt(item.income)}`}
                  />
                  <div
                    className="w-3.5 rounded-t-md bg-rose-400 transition-all duration-500 group-hover:bg-rose-500"
                    style={{
                      height: `${(item.expense / maxValue) * 100}%`,
                      minHeight: item.expense > 0 ? "4px" : "0",
                    }}
                    title={`Expense: ${fmt(item.expense)}`}
                  />
                </div>
                <span className="mt-2 h-4 text-[11px] font-medium text-slate-500">
                  {item.month}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CashFlowCard;
