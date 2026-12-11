import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { Sparkles, Landmark, ArrowRight } from "lucide-react";
import { toast } from "react-toastify";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import StatsGrid from "../components/dashboard/StatsGrid";
import CashFlowCard from "../components/dashboard/CashFlowCard";
import RecentActivityCard from "../components/dashboard/RecentActivityCard";
import ExpenseBreakdownCard from "../components/dashboard/ExpenseBreakdownCard";
import MonthlyBudgetCard from "../components/dashboard/MonthlyBudgetCard";
import UpcomingBillsCard from "../components/dashboard/UpcomingBillsCard";
import SavingsGoalCard from "../components/dashboard/SavingsGoalCard";
import { seedDemoWorkspace } from "../../utils/demoData";

const DashboardPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const accounts = useSelector((s) => s.accounts.accounts);
  const transactions = useSelector((s) => s.transactions.transactions);
  const isFreshWorkspace = accounts.length === 0 && transactions.length === 0;

  const handleLoadDemo = () => {
    seedDemoWorkspace(dispatch);
    toast.success("Sample workspace loaded — explore your dashboard!");
  };

  return (
    <div className="space-y-6">
      <DashboardHeader />

      {isFreshWorkspace && (
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-teal-200/80 bg-linear-to-r from-teal-50 via-white to-slate-50 p-5 shadow-xs sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white shadow-sm shadow-teal-600/20">
              <Sparkles size={18} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Welcome to your new Walletly workspace
              </h2>
              <p className="mt-0.5 text-xs text-slate-600">
                Connect your first account to start tracking, or load sample
                financial data to explore charts, budgets, and insights right
                away.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleLoadDemo}
              className="flex h-9 items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 text-xs font-semibold text-white transition hover:bg-slate-800"
            >
              <Sparkles size={13} className="text-teal-400" />
              Load Sample Data
            </button>
            <button
              type="button"
              onClick={() => navigate("/main/accounts")}
              className="flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Landmark size={13} className="text-teal-600" />
              Add Account
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      )}

      <StatsGrid />

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        {/* Primary Column */}
        <div className="min-w-0 space-y-6">
          <CashFlowCard />
          <RecentActivityCard />
        </div>

        {/* Secondary Rail */}
        <div className="space-y-6">
          <ExpenseBreakdownCard />
          <MonthlyBudgetCard />
          <UpcomingBillsCard />
          <SavingsGoalCard />
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
