import { useState } from "react";
import { Layers, Wallet, Activity } from "lucide-react";
import BudgetHeader from "../components/BudgetHeader";
import CategoryBudgets from "../components/CategoryBudgets";
import BudgetAlerts from "../components/BudgetAlerts";
import BudgetForm from "../components/BudgetForm";
import { useBudgetHook } from "../../hooks/useBudgetHook";
import { useDashboard } from "../../../../shared/hooks/useDashboard";

const BudgetsPage = () => {
  const { budgets, alerts, deleteBudget } = useBudgetHook();
  const { fmt } = useDashboard();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);

  const openNew = () => {
    setEditingBudget(null);
    setIsModalOpen(true);
  };

  const openEdit = (budget) => {
    setEditingBudget(budget);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingBudget(null);
  };

  const totalLimit = budgets.reduce((s, b) => s + Number(b.limit), 0);
  const totalSpent = budgets.reduce((s, b) => s + b.spent, 0);
  const hasOver = budgets.some((b) => b.isOver);

  return (
    <div className="space-y-6">
      <BudgetHeader onNewBudget={openNew} />

      {/* Summary KPI strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">Active Budgets</p>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
              <Layers size={15} />
            </div>
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
            {budgets.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">Total Monthly Limit</p>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
              <Wallet size={15} />
            </div>
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
            {fmt(totalLimit)}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">Total Spent</p>
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                hasOver ? "bg-rose-50 text-rose-500" : "bg-emerald-50 text-emerald-600"
              }`}
            >
              <Activity size={15} />
            </div>
          </div>
          <p
            className={`mt-2 text-2xl font-bold tabular-nums ${
              hasOver ? "text-rose-600" : "text-teal-600"
            }`}
          >
            {fmt(totalSpent)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <CategoryBudgets
          budgets={budgets}
          onEdit={openEdit}
          onDelete={deleteBudget}
          fmt={fmt}
          onNew={openNew}
        />

        <BudgetAlerts alerts={alerts} fmt={fmt} />
      </div>

      {isModalOpen && (
        <BudgetForm budgetToEdit={editingBudget} onClose={closeModal} />
      )}
    </div>
  );
};

export default BudgetsPage;
