import { Plus } from "lucide-react";

const GoalHeader = ({ onNewGoal }) => {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Savings Goals
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Set financial targets, track contributions, and hit milestones faster.
        </p>
      </div>

      <button
        onClick={onNewGoal}
        className="flex h-9 items-center gap-1.5 self-start rounded-lg bg-teal-600 px-3.5 text-xs font-semibold text-white shadow-sm shadow-teal-600/20 transition hover:bg-teal-700 sm:self-auto"
      >
        <Plus size={14} strokeWidth={2.5} />
        Create Goal
      </button>
    </div>
  );
};

export default GoalHeader;
