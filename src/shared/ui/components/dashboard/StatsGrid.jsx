import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Target,
  ArrowUpRight,
} from "lucide-react";
import { useNavigate } from "react-router";
import { useSelector } from "react-redux";
import { useDashboard } from "../../../hooks/useDashboard";

const StatsGrid = () => {
  const navigate = useNavigate();
  const accounts = useSelector((s) => s.accounts.accounts);
  const { stats, fmt } = useDashboard();

  const savingsRate =
    stats.monthlyIncome > 0
      ? Math.round(((stats.monthlyIncome - stats.monthlyExpense) / stats.monthlyIncome) * 100)
      : 0;

  const secondaryStats = [
    {
      title: "Monthly Income",
      value: fmt(stats.monthlyIncome),
      sub: "Inflow this month",
      badgeStyle: "bg-emerald-50 text-emerald-700",
      iconWrap: "bg-emerald-50 text-emerald-600 ring-emerald-600/10",
      icon: TrendingUp,
      onClick: () => navigate("/main/transactions"),
    },
    {
      title: "Monthly Expenses",
      value: fmt(stats.monthlyExpense),
      sub: "Outflow this month",
      badgeStyle:
        stats.monthlyExpense === 0
          ? "bg-slate-100 text-slate-600"
          : "bg-rose-50 text-rose-600",
      iconWrap: "bg-rose-50 text-rose-500 ring-rose-600/10",
      icon: TrendingDown,
      onClick: () => navigate("/main/transactions"),
    },
    {
      title: "Net Savings",
      value: fmt(Math.max(0, stats.savings)),
      sub:
        stats.monthlyIncome > 0
          ? `${savingsRate}% savings rate`
          : "Income − expenses",
      badgeStyle:
        stats.savings >= 0
          ? "bg-indigo-50 text-indigo-700"
          : "bg-amber-50 text-amber-700",
      iconWrap: "bg-indigo-50 text-indigo-600 ring-indigo-600/10",
      icon: Target,
      onClick: () => navigate("/main/goals"),
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {/* Primary Hero KPI Card */}
      <div
        onClick={() => navigate("/main/accounts")}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && navigate("/main/accounts")}
        className="group relative overflow-hidden rounded-xl bg-slate-950 p-5 text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
      >
        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-teal-500/20 blur-2xl" />
        <div className="relative z-10 mb-3 flex items-center justify-between">
          <p className="text-xs font-medium text-slate-300">Total Balance</p>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-teal-400">
            <Wallet size={15} />
          </div>
        </div>

        <div className="relative z-10 space-y-2">
          <h3 className="text-2xl font-bold tracking-tight text-white tabular-nums">
            {fmt(stats.totalBalance)}
          </h3>
          <div className="flex items-center justify-between text-[11px]">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-teal-500/15 px-2 py-0.5 font-medium text-teal-300">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
              {accounts.length} account{accounts.length !== 1 ? "s" : ""}
            </span>
            <span className="inline-flex items-center gap-0.5 text-slate-400 transition group-hover:text-white">
              Accounts <ArrowUpRight size={12} />
            </span>
          </div>
        </div>
      </div>

      {/* Secondary KPI Cards */}
      {secondaryStats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.title}
            onClick={stat.onClick}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && stat.onClick()}
            className="group rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm"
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
              <div className="flex items-center justify-between">
                <span
                  className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium ${stat.badgeStyle}`}
                >
                  {stat.sub}
                </span>
                <ArrowUpRight
                  size={13}
                  className="text-slate-300 transition group-hover:text-slate-600"
                />
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default StatsGrid;
