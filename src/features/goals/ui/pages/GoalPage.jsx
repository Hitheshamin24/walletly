import { useState } from "react";
import { Target, PiggyBank, CheckCircle2 } from "lucide-react";
import GoalHeader from "../components/GoalHeader";
import CategorySection from "../components/CategorySection";
import GoalsSection from "../components/GoalsSection";
import GoalForm from "../components/GoalForm";
import ContributeModal from "../components/ContributeModal";
import { useGoalHook } from "../../hooks/useGoalHook";
import { useDashboard } from "../../../../shared/hooks/useDashboard";

const GoalPage = () => {
  const { goals, completedCount, totalSaved, totalTarget, deleteGoal } =
    useGoalHook();
  const { fmt } = useDashboard();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  const [contributingGoal, setContributingGoal] = useState(null);

  const openNew = () => {
    setEditingGoal(null);
    setIsFormOpen(true);
  };
  const openEdit = (goal) => {
    setEditingGoal(goal);
    setIsFormOpen(true);
  };
  const closeForm = () => {
    setIsFormOpen(false);
    setEditingGoal(null);
  };
  const openContribute = (goal) => setContributingGoal(goal);
  const closeContribute = () => setContributingGoal(null);

  const overallPct =
    totalTarget > 0
      ? Math.min(Math.round((totalSaved / totalTarget) * 100), 100)
      : 0;

  return (
    <div className="space-y-6">
      <GoalHeader onNewGoal={openNew} />

      {/* Summary KPI strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">Total Goals</p>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
              <Target size={15} />
            </div>
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
            {goals.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">Total Saved</p>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
              <PiggyBank size={15} />
            </div>
          </div>
          <p className="mt-2 text-2xl font-bold text-teal-600 tabular-nums">
            {fmt(totalSaved)}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">Completed</p>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <CheckCircle2 size={15} />
            </div>
          </div>
          <p className="mt-2 text-2xl font-bold text-indigo-600 tabular-nums">
            {completedCount}/{goals.length}
          </p>
        </div>
      </div>

      {/* Overall progress */}
      {goals.length > 0 && (
        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="mb-2.5 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-900">
              Overall Milestone Progress
            </p>
            <p className="text-xs font-medium text-slate-500 tabular-nums">
              {fmt(totalSaved)} of {fmt(totalTarget)}
            </p>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-teal-600 transition-all duration-500"
              style={{ width: `${overallPct}%` }}
            />
          </div>
          <p className="mt-2 text-right text-xs font-semibold text-teal-600 tabular-nums">
            {overallPct}% of combined targets
          </p>
        </div>
      )}

      {/* Category breakdown from real transactions */}
      <CategorySection fmt={fmt} />

      {/* Goals list */}
      <GoalsSection
        goals={goals}
        onEdit={openEdit}
        onDelete={deleteGoal}
        onContribute={openContribute}
        onNew={openNew}
        fmt={fmt}
      />

      {isFormOpen && <GoalForm goalToEdit={editingGoal} onClose={closeForm} />}
      {contributingGoal && (
        <ContributeModal
          goal={contributingGoal}
          onClose={closeContribute}
          fmt={fmt}
        />
      )}
    </div>
  );
};

export default GoalPage;
