import {
  Target,
  Pencil,
  Trash2,
  PlusCircle,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";

const GoalCard = ({ goal, onEdit, onDelete, onContribute, fmt }) => {
  const isCompleted = goal.isCompleted;

  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div
      className={`rounded-xl border bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition hover:shadow-sm ${
        isCompleted ? "border-teal-200/90" : "border-slate-200/80 hover:border-slate-300/80"
      }`}
    >
      {/* Header */}
      <div className="mb-4 flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
            style={{
              backgroundColor: isCompleted
                ? "#0d94881a"
                : (goal.color ?? "#0d9488") + "1a",
            }}
          >
            {isCompleted ? (
              <CheckCircle2 size={16} className="text-teal-600" />
            ) : (
              <Target size={16} style={{ color: goal.color ?? "#0d9488" }} />
            )}
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              {goal.title}
            </h3>
            {goal.deadline && (
              <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-400">
                <CalendarDays size={11} />
                {formatDate(goal.deadline)}
              </p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1">
          <button
            onClick={() => onContribute(goal)}
            title="Add contribution"
            className="flex h-7 items-center gap-1 rounded-lg bg-teal-50 px-2 text-xs font-semibold text-teal-700 transition hover:bg-teal-100"
          >
            <PlusCircle size={13} />
            Fund
          </button>
          <button
            onClick={() => onEdit(goal)}
            title="Edit"
            className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <Pencil size={13} />
          </button>
          <button
            onClick={() => onDelete(goal.id)}
            title="Delete"
            className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      {/* Amounts */}
      <div className="mb-3 flex items-end justify-between tabular-nums">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Saved
          </p>
          <p className="mt-0.5 text-xl font-bold text-slate-900">
            {fmt(goal.saved)}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Target
          </p>
          <p className="mt-0.5 text-sm font-semibold text-slate-600">
            {fmt(goal.target)}
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-2 h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${goal.percentage}%`,
            backgroundColor: isCompleted
              ? "#0d9488"
              : (goal.color ?? "#0d9488"),
          }}
        />
      </div>
      <div className="flex justify-between text-xs tabular-nums">
        <span
          className={
            isCompleted ? "font-semibold text-teal-600" : "text-slate-500"
          }
        >
          {isCompleted
            ? "Goal Achieved"
            : `${fmt(goal.target - goal.saved)} remaining`}
        </span>
        <span className="font-semibold text-slate-700">{goal.percentage}%</span>
      </div>

      {/* Recent contributions */}
      {goal.contributions?.length > 0 && (
        <div className="mt-4 border-t border-slate-100 pt-3">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Recent Contributions
          </p>
          <div className="space-y-2">
            {goal.contributions.slice(0, 2).map((c, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div>
                  <p className="font-medium text-slate-700">{c.note}</p>
                  <p className="text-[11px] text-slate-400">{c.date}</p>
                </div>
                <span className="font-semibold text-teal-600 tabular-nums">
                  +{fmt(c.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const GoalsSection = ({
  goals,
  onEdit,
  onDelete,
  onContribute,
  onNew,
  fmt,
}) => {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Target size={16} className="text-indigo-600" />
          <h2 className="text-base font-semibold text-slate-900">
            Active Goals
          </h2>
        </div>
        <span className="text-xs font-medium text-slate-500 tabular-nums">
          {goals.filter((g) => g.isCompleted).length}/{goals.length} completed
        </span>
      </div>

      {goals.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-slate-200 bg-white py-14 text-center">
          <Target size={28} className="text-slate-300" />
          <div>
            <p className="text-sm font-semibold text-slate-700">No goals yet</p>
            <p className="mt-1 text-xs text-slate-400">
              Create a savings goal to start tracking milestones
            </p>
          </div>
          <button
            onClick={onNew}
            className="mt-1 rounded-lg bg-teal-600 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-teal-600/20 transition hover:bg-teal-700"
          >
            Create First Goal
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {goals.map((goal) => (
            <GoalCard
              key={goal.id}
              goal={goal}
              onEdit={onEdit}
              onDelete={onDelete}
              onContribute={onContribute}
              fmt={fmt}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default GoalsSection;
