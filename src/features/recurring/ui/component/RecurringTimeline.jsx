import {
  CalendarDays,
  Pencil,
  Trash2,
  Pause,
  Play,
  AlertTriangle,
  RepeatIcon,
} from "lucide-react";

const FREQUENCY_LABELS = {
  daily: "Daily",
  weekly: "Weekly",
  monthly: "Monthly",
  yearly: "Yearly",
};

const RecurringTimeline = ({
  items,
  onEdit,
  onDelete,
  onPauseResume,
  fmt,
}) => {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-slate-200 bg-white py-16 text-center">
        <RepeatIcon size={28} className="text-slate-300" />
        <div>
          <p className="text-sm font-semibold text-slate-700">
            No recurring rules yet
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Add subscriptions and scheduled payments to track them on your timeline
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
            <CalendarDays size={14} />
          </div>
          <h2 className="text-base font-semibold text-slate-900">
            Scheduled Timeline
          </h2>
        </div>
        <span className="text-xs font-medium text-slate-500">
          {items.length} item{items.length !== 1 ? "s" : ""}
        </span>
      </div>

      <div className="space-y-3">
        {[...items]
          .sort((a, b) => new Date(a.nextDate) - new Date(b.nextDate))
          .map((item) => (
            <div
              key={item.id}
              className={`flex items-center gap-3.5 rounded-xl border bg-white px-4 py-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition hover:shadow-sm ${
                item.paused
                  ? "border-slate-200/60 opacity-65"
                  : item.isOverdue
                    ? "border-rose-200"
                    : item.isDueSoon
                      ? "border-amber-200"
                      : "border-slate-200/80 hover:border-slate-300"
              }`}
            >
              {/* Color bar */}
              <div
                className="h-10 w-1.5 shrink-0 rounded-full"
                style={{
                  backgroundColor: item.paused
                    ? "#cbd5e1"
                    : (item.color ?? "#0d9488"),
                }}
              />

              {/* Details */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="truncate text-sm font-semibold text-slate-800">
                    {item.name}
                  </p>
                  {item.paused && (
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-500">
                      Paused
                    </span>
                  )}
                  {item.isOverdue && !item.paused && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-rose-50 px-2 py-0.5 text-[11px] font-semibold text-rose-600">
                      <AlertTriangle size={11} /> Overdue
                    </span>
                  )}
                  {item.isDueSoon && !item.isOverdue && !item.paused && (
                    <span className="rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700">
                      Due soon
                    </span>
                  )}
                </div>

                <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
                  <span className="capitalize text-slate-500">
                    {item.category}
                  </span>
                  <span>·</span>
                  <span>{FREQUENCY_LABELS[item.frequency]}</span>
                  <span>·</span>
                  <span
                    className={
                      item.isOverdue
                        ? "font-semibold text-rose-500"
                        : item.isDueSoon
                          ? "font-semibold text-amber-600"
                          : "text-slate-500"
                    }
                  >
                    Next: {item.nextDateFormatted}
                    {!item.isOverdue && !item.paused && ` (${item.daysUntil}d)`}
                  </span>
                </div>
              </div>

              {/* Amount */}
              <div className="shrink-0 text-right">
                <p
                  className={`text-sm font-bold tabular-nums ${
                    item.type === "income" ? "text-teal-600" : "text-slate-900"
                  }`}
                >
                  {item.type === "income" ? "+" : "-"}
                  {fmt(item.amount)}
                </p>
                <p className="text-[11px] capitalize text-slate-400">
                  {item.type}
                </p>
              </div>

              {/* Action buttons */}
              <div className="flex shrink-0 items-center gap-1">
                <button
                  onClick={() => onPauseResume(item.id)}
                  title={item.paused ? "Resume" : "Pause"}
                  className={`flex h-7 w-7 items-center justify-center rounded-lg transition ${
                    item.paused
                      ? "text-teal-600 hover:bg-teal-50"
                      : "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  }`}
                >
                  {item.paused ? <Play size={13} /> : <Pause size={13} />}
                </button>
                <button
                  onClick={() => onEdit(item)}
                  title="Edit"
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                >
                  <Pencil size={13} />
                </button>
                <button
                  onClick={() => onDelete(item.id)}
                  title="Delete"
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default RecurringTimeline;
