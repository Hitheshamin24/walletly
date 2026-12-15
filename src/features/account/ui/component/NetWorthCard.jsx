import React from "react";
import { TrendingDown, TrendingUp } from "lucide-react";
import { useAccountHook } from "../../hooks/useAccountsHook";
import { useDashboard } from "../../../../shared/hooks/useDashboard";

const NetWorthCard = () => {
  const { calculateTotal, accounts } = useAccountHook();
  const { totalCurrency, keys, profitPercentage } = calculateTotal();
  const { fmt } = useDashboard();
  const isProfit = profitPercentage >= 0;

  let totalAssets = 0;
  let totalLiabilities = 0;

  accounts.forEach((acc) => {
    const bal = Number(acc.currentBalance) || 0;
    if (bal >= 0) totalAssets += bal;
    else totalLiabilities += bal;
  });

  return (
    <div className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] lg:col-span-2">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Total Available Balance
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2">
            {keys.length === 0 ? (
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
                {fmt(0)}
              </h2>
            ) : (
              keys.map((val) => {
                const amount = Number(totalCurrency[val]) || 0;
                const isPositive = amount > 0;
                const isNegative = amount < 0;

                return (
                  <div key={val} className="flex items-baseline gap-1.5">
                    <span className="text-base font-semibold text-slate-400">
                      {val}
                    </span>
                    <h2
                      className={`text-3xl font-bold tracking-tight tabular-nums ${
                        isNegative
                          ? "text-rose-600"
                          : isPositive
                            ? "text-slate-900"
                            : "text-slate-800"
                      }`}
                    >
                      {isNegative && "-"}
                      {Math.abs(amount).toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </h2>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold tabular-nums ${
            isProfit
              ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/15"
              : "bg-rose-50 text-rose-600 ring-1 ring-inset ring-rose-600/15"
          }`}
        >
          {isProfit ? (
            <TrendingUp size={13} strokeWidth={2.5} />
          ) : (
            <TrendingDown size={13} strokeWidth={2.5} />
          )}
          {isProfit ? "+" : "-"}
          {Math.abs(profitPercentage)}%
        </span>
      </div>

      <div className="mt-6 border-t border-slate-100 pt-4">
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-xs font-medium text-slate-400">Total Assets</p>
            <p className="mt-1 text-sm font-bold text-slate-800 tabular-nums">
              {fmt(totalAssets)}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-400">Liabilities</p>
            <p className="mt-1 text-sm font-bold text-slate-800 tabular-nums">
              {fmt(totalLiabilities)}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-400">Sync Status</p>
            <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-teal-600">
              <span className="h-2 w-2 rounded-full bg-teal-500" />
              Live
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NetWorthCard;
