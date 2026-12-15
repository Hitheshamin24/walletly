import { Plus } from "lucide-react";

const BudgetHeader = ({ onNewBudget }) => {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Budgets
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Track category spending limits and catch overruns before they happen.
        </p>
      </div>

      <button
        onClick={onNewBudget}
        className="flex h-9 items-center gap-1.5 self-start rounded-lg bg-teal-600 px-3.5 text-xs font-semibold text-white shadow-sm shadow-teal-600/20 transition hover:bg-teal-700 sm:self-auto"
      >
        <Plus size={14} strokeWidth={2.5} />
        Set New Budget
      </button>
    </div>
  );
};

export default BudgetHeader;
