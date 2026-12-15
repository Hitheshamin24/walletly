import { useEffect } from "react";
import { X, Check } from "lucide-react";
import { useBudgetHook, useBudgetForm } from "../../hooks/useBudgetHook";

const CATEGORIES = [
  "Food", "Groceries", "Transport", "Housing", "Rent", "Bills",
  "Utilities", "Entertainment", "Shopping", "Health", "Education",
  "Salary", "Freelance", "Investment", "Other",
];

const COLORS = [
  { label: "Teal", value: "#0f766e" },
  { label: "Blue", value: "#2563eb" },
  { label: "Indigo", value: "#4f46e5" },
  { label: "Amber", value: "#d97706" },
  { label: "Rose", value: "#e11d48" },
  { label: "Violet", value: "#7c3aed" },
];

const BudgetForm = ({ onClose, budgetToEdit }) => {
  const { createBudget, editBudget } = useBudgetHook();
  const { register, handleSubmit, reset, watch, setValue, handleError } =
    useBudgetForm();

  const selectedColor = watch("color");

  useEffect(() => {
    if (budgetToEdit) {
      reset({
        name: budgetToEdit.name,
        category: budgetToEdit.category,
        limit: budgetToEdit.limit,
        color: budgetToEdit.color ?? "#0f766e",
      });
    } else {
      reset({ color: "#0f766e" });
    }
  }, [budgetToEdit, reset]);

  const onSubmit = (data) => {
    if (budgetToEdit) {
      editBudget(data, budgetToEdit.id, onClose);
    } else {
      createBudget(data, onClose);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              {budgetToEdit ? "Edit Budget" : "Set New Budget"}
            </h2>
            <p className="text-xs text-slate-500">
              Define a monthly spending cap by category
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={16} />
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(onSubmit, handleError)}
          className="space-y-4 px-5 py-5"
        >
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Budget Name
            </label>
            <input
              {...register("name", { required: "Budget name is required" })}
              placeholder="e.g. Monthly Groceries"
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Category
            </label>
            <select
              {...register("category", { required: "Category is required" })}
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 outline-none transition hover:border-slate-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15"
            >
              <option value="">Select a category</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Monthly Limit
            </label>
            <input
              {...register("limit", {
                required: "Limit is required",
                min: { value: 1, message: "Limit must be greater than 0" },
              })}
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-800 tabular-nums outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-slate-700">
              Color Tag
            </label>
            <div className="flex gap-2.5">
              {COLORS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setValue("color", c.value)}
                  title={c.label}
                  className={`h-7 w-7 rounded-full transition-all ${
                    selectedColor === c.value
                      ? "scale-110 ring-2 ring-slate-400 ring-offset-2"
                      : "opacity-75 hover:opacity-100"
                  }`}
                  style={{ backgroundColor: c.value }}
                />
              ))}
            </div>
            <input type="hidden" {...register("color")} />
          </div>
        </form>

        {/* Footer */}
        <div className="flex justify-end gap-2.5 border-t border-slate-100 bg-slate-50/70 px-5 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="h-9 rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit(onSubmit, handleError)}
            className="flex h-9 items-center gap-1.5 rounded-lg bg-teal-600 px-4 text-xs font-semibold text-white shadow-sm shadow-teal-600/20 transition hover:bg-teal-700"
          >
            <Check size={14} strokeWidth={2.5} />
            {budgetToEdit ? "Update Budget" : "Create Budget"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BudgetForm;
