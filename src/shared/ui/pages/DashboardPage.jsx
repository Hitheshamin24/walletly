import DashboardHeader from "../components/dashboard/DashboardHeader";
import StatsGrid from "../components/dashboard/StatsGrid";
import CashFlowCard from "../components/dashboard/CashFlowCard";
import RecentActivityCard from "../components/dashboard/RecentActivityCard";
import ExpenseBreakdownCard from "../components/dashboard/ExpenseBreakdownCard";
import MonthlyBudgetCard from "../components/dashboard/MonthlyBudgetCard";
import UpcomingBillsCard from "../components/dashboard/UpcomingBillsCard";
import SavingsGoalCard from "../components/dashboard/SavingsGoalCard";

const DashboardPage = () => {
  return (
    <div className="space-y-6">
      <DashboardHeader />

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
