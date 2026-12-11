import { Target, Pencil, Trash2 } from "lucide-react";

const BudgetCard = ({ budget, onEdit, onDelete, fmt }) => {
  const isOver = budget.isOver;
  const pct = Math.min(budget.percentage, 100);

  const barColor =
    budget.percentage >= 100
      ? "bg-rose-500"
      : budget.percentage >= 75
        ? "bg-amber-500"
        : "bg-teal-600";

  const statusBadge =
    budget.percentage >= 100
      ? { label: "Exceeded", cls: "bg-rose-50 text-rose-700" }
      : budget.percentage >= 75
        ? { label: "Near limit", cls: "bg-amber-50 text-amber-700" }
        : { label: "On track", cls: "bg-emerald-50 text-emerald-700" };

  return (
    <div
      onClick={() => onEdit(budget)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onEdit(budget)}
      className="group cursor-pointer rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition hover:-translate-y-0.5 hover:border-slate-300/80 hover:shadow-sm"
    >
      <div className="mb-4 flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <span
            className="h-3.5 w-3.5 shrink-0 rounded-full ring-4 ring-slate-50"
            style={{ backgroundColor: budget.color ?? "#0d9488" }}
          />
          <div>
            <div className="flex items-center gap-2">
              <p className="text-sm font-semibold text-slate-900 group-hover:text-teal-700">
                {budget.name}
              </p>
              <span
                className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${statusBadge.cls}`}
              >
                {statusBadge.label}
              </span>
            </div>
            <p className="mt-0.5 text-xs capitalize text-slate-400">
              {budget.category} · Monthly
            </p>
          </div>
        </div>

        <div
          className="flex items-center gap-1 opacity-70 transition group-hover:opacity-100"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => onEdit(budget)}
            title="Edit"
            className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-teal-50 hover:text-teal-600"
          >
            <Pencil size={13} />
          </button>
          <button
            onClick={() => onDelete(budget.id)}
            title="Delete"
            className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      <div className="mb-2.5 flex items-baseline justify-between tabular-nums">
        <span
          className={`text-xl font-bold ${isOver ? "text-rose-600" : "text-slate-900"}`}
        >
          {fmt(budget.spent)}
        </span>
        <span className="text-xs text-slate-500">of {fmt(budget.limit)}</span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full transition-all duration-500 ${barColor}`}
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="mt-2.5 flex justify-between text-xs tabular-nums">
        <span
          className={isOver ? "font-semibold text-rose-600" : "text-slate-500"}
        >
          {isOver
            ? `${fmt(budget.spent - budget.limit)} over limit`
            : `${fmt(budget.limit - budget.spent)} remaining`}
        </span>
        <span
          className={`font-semibold ${
            budget.percentage >= 100
              ? "text-rose-600"
              : budget.percentage >= 75
                ? "text-amber-600"
                : "text-slate-600"
          }`}
        >
          {budget.percentage}% used
        </span>
      </div>
    </div>
  );
};

const CategoryBudgets = ({ budgets, onEdit, onDelete, fmt, onNew }) => {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Target size={16} className="text-teal-600" />
          <h2 className="text-base font-semibold text-slate-900">
            Category Budgets
          </h2>
        </div>
        <span className="text-xs font-medium text-slate-500">
          {budgets.length} budget{budgets.length !== 1 ? "s" : ""}
        </span>
      </div>

      {budgets.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-slate-200 bg-white py-14 text-center">
          <Target size={28} className="text-slate-300" />
          <div>
            <p className="text-sm font-semibold text-slate-700">
              No budgets configured
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Create your first category budget to track monthly limits
            </p>
          </div>
          <button
            onClick={onNew}
            className="mt-1 rounded-lg bg-teal-600 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-teal-600/20 transition hover:bg-teal-700"
          >
            Set New Budget
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {budgets.map((budget) => (
            <BudgetCard
              key={budget.id}
              budget={budget}
              onEdit={onEdit}
              onDelete={onDelete}
              fmt={fmt}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryBudgets;
