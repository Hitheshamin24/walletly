import { Target, ArrowRight, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router";
import { useDashboard } from "../../../hooks/useDashboard";
import { useGoalHook } from "../../../../features/goals/hooks/useGoalHook";

const SavingsGoalCard = () => {
  const navigate = useNavigate();
  const { fmt } = useDashboard();
  const { goals, totalSaved, totalTarget, completedCount } = useGoalHook();

  const hasGoals = goals.length > 0;
  const overallPct =
    totalTarget > 0
      ? Math.min(Math.round((totalSaved / totalTarget) * 100), 100)
      : 0;

  const activeGoals = goals.filter((g) => !g.isCompleted).slice(0, 2);

  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-600 ring-1 ring-inset ring-amber-600/10">
            <Target size={15} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Savings Goals
            </h3>
            <p className="text-xs text-slate-500">
              {hasGoals
                ? `${completedCount}/${goals.length} completed`
                : "Track your targets"}
            </p>
          </div>
        </div>
        <button
          onClick={() => navigate("/main/goals")}
          className="flex items-center gap-1 text-xs font-semibold text-teal-600 hover:underline"
        >
          View all <ArrowRight size={12} />
        </button>
      </div>

      {!hasGoals ? (
        <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-slate-200 bg-slate-50/50 px-4 py-6 text-center">
          <Target size={24} className="text-amber-300" />
          <p className="text-xs font-semibold text-slate-600">No goals yet</p>
          <button
            onClick={() => navigate("/main/goals")}
            className="mt-1 flex items-center gap-1.5 rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 transition hover:bg-amber-100"
          >
            Create a Goal <ArrowRight size={12} />
          </button>
        </div>
      ) : (
        <>
          <div className="mb-4">
            <div className="mb-1.5 flex justify-between text-xs tabular-nums">
              <span className="font-medium text-slate-600">
                Overall: {fmt(totalSaved)}
              </span>
              <span className="text-slate-400">of {fmt(totalTarget)}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-amber-500 transition-all duration-500"
                style={{ width: `${overallPct}%` }}
              />
            </div>
            <p className="mt-1.5 text-right text-[11px] font-medium text-slate-500 tabular-nums">
              {overallPct}% achieved
            </p>
          </div>

          <div className="space-y-2.5 border-t border-slate-100 pt-3">
            {activeGoals.map((g) => (
              <div key={g.id} className="flex items-center gap-2.5 text-xs">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: g.color ?? "#0d9488" }}
                />
                <span className="min-w-0 flex-1 truncate font-medium text-slate-700">
                  {g.title}
                </span>
                <span className="font-semibold text-slate-800 tabular-nums">
                  {g.percentage}%
                </span>
              </div>
            ))}
            {completedCount > 0 && (
              <div className="flex items-center gap-1.5 pt-1 text-xs font-medium text-teal-600">
                <CheckCircle2 size={13} />
                {completedCount} goal{completedCount > 1 ? "s" : ""} completed!
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default SavingsGoalCard;
