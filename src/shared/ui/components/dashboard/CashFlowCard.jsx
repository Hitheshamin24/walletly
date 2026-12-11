import { useState } from "react";
import { BarChart3 } from "lucide-react";
import { useDashboard } from "../../../hooks/useDashboard";

const CashFlowCard = () => {
  const { cashFlow, fmt, currencySymbol } = useDashboard();
  const [hoveredMonth, setHoveredMonth] = useState(null);

  const maxValue = Math.max(
    ...cashFlow.map((m) => Math.max(m.income, m.expense)),
    1,
  );

  const yLabels = [
    maxValue,
    maxValue * 0.75,
    maxValue * 0.5,
    maxValue * 0.25,
    0,
  ];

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
            Hover a month to inspect income vs. expenses
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-teal-600" />
            Income{" "}
            <span className="font-semibold text-slate-900 tabular-nums">
              {fmt(totalIn)}
            </span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-rose-400" />
            Expenses{" "}
            <span className="font-semibold text-slate-900 tabular-nums">
              {fmt(totalOut)}
            </span>
          </span>
        </div>
      </div>

      {isEmpty ? (
        <div className="flex h-60 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-slate-200 bg-slate-50/50 text-slate-400">
          <BarChart3 size={28} className="text-slate-300" />
          <p className="text-sm font-medium text-slate-600">
            No cash flow data yet
          </p>
          <p className="text-xs text-slate-400">
            Add income or expense transactions to visualize monthly trends
          </p>
        </div>
      ) : (
        <div className="relative h-64 pt-2">
          {/* Y-axis grid lines */}
          <div className="absolute inset-0 bottom-6 flex flex-col justify-between">
            {yLabels.map((value, i) => (
              <div
                key={i}
                className="flex items-center gap-3 text-[11px] text-slate-400"
              >
                <span className="w-12 text-right tabular-nums">
                  {fmtY(value)}
                </span>
                <div className="h-px flex-1 border-t border-dashed border-slate-100" />
              </div>
            ))}
          </div>

          {/* Bars with Interactive Hover Popovers */}
          <div className="absolute bottom-0 left-14 right-0 top-2 flex items-end justify-around">
            {cashFlow.map((item) => {
              const isHovered = hoveredMonth === item.key;
              const net = item.income - item.expense;
              return (
                <div
                  key={item.key}
                  onMouseEnter={() => setHoveredMonth(item.key)}
                  onMouseLeave={() => setHoveredMonth(null)}
                  className={`relative flex h-full w-16 flex-col items-center justify-end rounded-lg px-1 transition ${
                    isHovered ? "bg-slate-50/90" : ""
                  }`}
                >
                  {isHovered && (
                    <div className="pointer-events-none absolute -top-2 z-20 w-40 -translate-y-full rounded-xl border border-slate-800 bg-slate-950 p-2.5 text-[11px] text-white shadow-xl">
                      <p className="mb-1.5 font-semibold text-slate-200">
                        {item.month} Summary
                      </p>
                      <div className="space-y-1 tabular-nums">
                        <div className="flex justify-between">
                          <span className="text-teal-400">Income</span>
                          <span className="font-semibold">
                            {fmt(item.income)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-rose-400">Expense</span>
                          <span className="font-semibold">
                            {fmt(item.expense)}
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
                            {fmt(net)}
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
                        height: `${(item.income / maxValue) * 100}%`,
                        minHeight: item.income > 0 ? "4px" : "0",
                      }}
                    />
                    <div
                      className={`w-3.5 rounded-t-md transition-all duration-300 ${
                        isHovered ? "bg-rose-500" : "bg-rose-400"
                      }`}
                      style={{
                        height: `${(item.expense / maxValue) * 100}%`,
                        minHeight: item.expense > 0 ? "4px" : "0",
                      }}
                    />
                  </div>
                  <span
                    className={`mt-2 h-4 text-[11px] font-medium ${
                      isHovered ? "text-slate-900 font-semibold" : "text-slate-500"
                    }`}
                  >
                    {item.month}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default CashFlowCard;
