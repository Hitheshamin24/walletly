import { useState } from "react";
import { Repeat, DollarSign, Bell } from "lucide-react";
import RecurringHeader from "../component/RecurringHeader";
import RecurringSummary from "../component/RecurringSummary";
import RecurringTimeline from "../component/RecurringTimeline";
import RecurringForm from "../component/RecurringForm";
import { useRecurringHook } from "../../hooks/useRecurringHook";
import { useDashboard } from "../../../../shared/hooks/useDashboard";

const RecurringPage = () => {
  const { items, summary, deleteRecurring, pauseResume } = useRecurringHook();
  const { fmt } = useDashboard();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const openAdd = () => {
    setEditingItem(null);
    setIsFormOpen(true);
  };
  const openEdit = (item) => {
    setEditingItem(item);
    setIsFormOpen(true);
  };
  const closeForm = () => {
    setIsFormOpen(false);
    setEditingItem(null);
  };

  return (
    <div className="space-y-6">
      <RecurringHeader onAdd={openAdd} />

      {/* Summary KPI strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">Total Rules</p>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
              <Repeat size={15} />
            </div>
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
            {items.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">Monthly Total</p>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
              <DollarSign size={15} />
            </div>
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
            {fmt(summary.totalMonthly)}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">Due This Week</p>
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                summary.dueSoon > 0
                  ? "bg-amber-50 text-amber-600"
                  : "bg-slate-100 text-slate-400"
              }`}
            >
              <Bell size={15} />
            </div>
          </div>
          <p
            className={`mt-2 text-2xl font-bold tabular-nums ${
              summary.dueSoon > 0 ? "text-amber-600" : "text-slate-400"
            }`}
          >
            {summary.dueSoon}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <RecurringSummary summary={summary} fmt={fmt} />

        <RecurringTimeline
          items={items}
          onEdit={openEdit}
          onDelete={deleteRecurring}
          onPauseResume={pauseResume}
          fmt={fmt}
        />
      </div>

      {isFormOpen && (
        <RecurringForm itemToEdit={editingItem} onClose={closeForm} />
      )}
    </div>
  );
};

export default RecurringPage;
