const BalanceDistribution = ({ distribution }) => {
  const { totalBalance, balanceItems, gradientStr } = distribution;

  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-slate-900">
          Balance Distribution
        </h2>
        <p className="mt-0.5 text-xs text-slate-500">
          Current liquidity across linked accounts
        </p>
      </div>

      <div className="flex flex-col items-center gap-6 sm:flex-row">
        {/* Donut */}
        <div
          className="relative flex h-32 w-32 shrink-0 items-center justify-center rounded-full"
          style={{ background: gradientStr }}
        >
          <div className="flex h-22 w-22 flex-col items-center justify-center rounded-full bg-white px-2 shadow-inner">
            <span className="text-[11px] font-medium text-slate-400">
              Total
            </span>
            <span className="w-full break-all text-center text-sm font-bold leading-tight text-slate-900 tabular-nums">
              {totalBalance >= 1000000
                ? `${(totalBalance / 1000000).toFixed(1)}M`
                : totalBalance >= 1000
                  ? `${(totalBalance / 1000).toFixed(1)}k`
                  : Number(totalBalance).toFixed(0)}
            </span>
          </div>
        </div>

        {/* Account breakdown */}
        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
          {balanceItems.map((item) => (
            <div
              key={item.name}
              className="rounded-xl border border-slate-200/70 bg-slate-50/70 p-3.5"
            >
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="truncate text-xs font-medium text-slate-600">
                  {item.name}
                </span>
              </div>

              <p className="mt-2 text-base font-bold text-slate-900 tabular-nums">
                {item.amount}
              </p>
              <p className="mt-0.5 text-xs text-slate-400 tabular-nums">
                {item.percentage} of balance
              </p>
            </div>
          ))}
          {balanceItems.length === 0 && (
            <div className="col-span-3 flex items-center justify-center rounded-lg border border-dashed border-slate-200 py-8 text-xs text-slate-400">
              No accounts added yet
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BalanceDistribution;
