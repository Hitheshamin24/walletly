import { useState } from "react";
import { X, Check } from "lucide-react";
import { useGoalHook } from "../../hooks/useGoalHook";

const ContributeModal = ({ goal, onClose, fmt }) => {
  const { contribute } = useGoalHook();
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  const remaining = goal.target - goal.saved;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Add Contribution
            </h2>
            <p className="text-xs text-slate-500">{goal.title}</p>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={16} />
          </button>
        </div>

        <div className="space-y-4 px-5 py-5">
          <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-4 text-center">
            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Remaining to goal
            </p>
            <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
              {fmt(remaining)}
            </p>
            <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-teal-600 transition-all"
                style={{
                  width: `${goal.percentage}%`,
                  backgroundColor: goal.color,
                }}
              />
            </div>
            <p className="mt-1.5 text-xs font-medium text-slate-500 tabular-nums">
              {goal.percentage}% complete
            </p>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Amount
            </label>
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-800 tabular-nums outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Note <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Monthly transfer"
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2.5 border-t border-slate-100 bg-slate-50/70 px-5 py-3.5">
          <button
            onClick={onClose}
            className="h-9 rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
          >
            Cancel
          </button>
          <button
            onClick={() => contribute(goal.id, amount, note, onClose)}
            className="flex h-9 items-center gap-1.5 rounded-lg bg-teal-600 px-4 text-xs font-semibold text-white shadow-sm shadow-teal-600/20 transition hover:bg-teal-700"
          >
            <Check size={14} strokeWidth={2.5} />
            Add {amount ? fmt(amount) : ""}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContributeModal;
