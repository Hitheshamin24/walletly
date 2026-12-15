import React, { useMemo } from "react";
import { useAccountHook } from "../../hooks/useAccountsHook";

const DistributionCard = () => {
  const { accounts } = useAccountHook();

  const distribution = useMemo(() => {
    let total = 0;
    const typeTotals = {
      bank: 0,
      wallet: 0,
      credit: 0,
    };

    accounts.forEach((acc) => {
      const bal = Math.abs(Number(acc.currentBalance) || 0);
      total += bal;
      const key = acc.accountType || "bank";
      if (typeTotals[key] !== undefined) {
        typeTotals[key] += bal;
      }
    });

    const getPct = (val) => (total > 0 ? Math.round((val / total) * 100) : 0);

    return {
      bank: {
        pct: getPct(typeTotals.bank),
        name: "Checking & Savings",
        color: "bg-teal-600",
      },
      wallet: {
        pct: getPct(typeTotals.wallet),
        name: "Digital Wallets",
        color: "bg-indigo-500",
      },
      credit: {
        pct: getPct(typeTotals.credit),
        name: "Credit Cards",
        color: "bg-rose-500",
      },
    };
  }, [accounts]);

  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">Distribution</h3>
          <p className="text-xs text-slate-500">Allocation by account type</p>
        </div>
      </div>

      <div className="space-y-4">
        {Object.entries(distribution).map(([key, data]) => (
          <div key={key}>
            <div className="mb-1.5 flex justify-between text-xs">
              <span className="font-medium text-slate-600">{data.name}</span>
              <span className="font-semibold text-slate-800 tabular-nums">
                {data.pct}%
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full ${data.color} transition-all duration-500`}
                style={{ width: `${data.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DistributionCard;
