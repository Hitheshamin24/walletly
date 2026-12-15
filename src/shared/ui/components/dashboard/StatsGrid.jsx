import { Wallet, TrendingUp, TrendingDown, Target } from "lucide-react";
import { useDashboard } from "../../../hooks/useDashboard";

const StatsGrid = () => {
  const { stats, fmt } = useDashboard();

  const items = [
    {
      title: "Total Balance",
      value: fmt(stats.totalBalance),
      sub: "Across all accounts",
      badgeStyle: "bg-teal-50 text-teal-700",
      iconWrap: "bg-teal-50 text-teal-600 ring-teal-600/10",
      icon: Wallet,
    },
    {
      title: "Monthly Income",
      value: fmt(stats.monthlyIncome),
      sub: "This month",
      badgeStyle: "bg-emerald-50 text-emerald-700",
      iconWrap: "bg-emerald-50 text-emerald-600 ring-emerald-600/10",
      icon: TrendingUp,
    },
    {
      title: "Monthly Expenses",
      value: fmt(stats.monthlyExpense),
      sub: "This month",
      badgeStyle:
        stats.monthlyExpense === 0
          ? "bg-slate-100 text-slate-600"
          : "bg-rose-50 text-rose-600",
      iconWrap: "bg-rose-50 text-rose-500 ring-rose-600/10",
      icon: TrendingDown,
    },
    {
      title: "Net Savings",
      value: fmt(Math.max(0, stats.savings)),
      sub: stats.savings >= 0 ? "Positive cash flow" : "Deficit this month",
      badgeStyle:
        stats.savings >= 0
          ? "bg-indigo-50 text-indigo-700"
          : "bg-amber-50 text-amber-700",
      iconWrap: "bg-indigo-50 text-indigo-600 ring-indigo-600/10",
      icon: Target,
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.title}
            className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition hover:border-slate-300/80 hover:shadow-sm"
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-medium text-slate-500">{stat.title}</p>
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-lg ring-1 ring-inset ${stat.iconWrap}`}
              >
                <Icon size={15} />
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold tracking-tight text-slate-900 tabular-nums">
                {stat.value}
              </h3>
              <span
                className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium ${stat.badgeStyle}`}
              >
                {stat.sub}
              </span>
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default StatsGrid;
