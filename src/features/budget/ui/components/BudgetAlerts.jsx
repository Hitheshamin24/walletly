import { Bell, AlertTriangle, CheckCircle2, Info } from "lucide-react";

const ALERT_STYLES = {
  error: {
    bg: "bg-rose-50/80 border border-rose-200/80",
    iconColor: "text-rose-500",
    titleColor: "text-rose-800",
    messageColor: "text-rose-600",
  },
  warning: {
    bg: "bg-amber-50/80 border border-amber-200/80",
    iconColor: "text-amber-500",
    titleColor: "text-amber-800",
    messageColor: "text-amber-700",
  },
  success: {
    bg: "bg-teal-50/80 border border-teal-200/80",
    iconColor: "text-teal-600",
    titleColor: "text-teal-800",
    messageColor: "text-teal-700",
  },
};

const BudgetAlerts = ({ alerts, fmt }) => {
  const alertItems = alerts.map((b) => {
    const isOver = b.isOver;
    return {
      type: isOver ? "error" : "warning",
      Icon: isOver ? AlertTriangle : Info,
      title: isOver ? "Budget Exceeded" : "Approaching Limit",
      message: isOver
        ? `You've exceeded your ${b.name} budget by ${fmt(b.spent - b.limit)}.`
        : `${b.name} is at ${b.percentage}% — ${fmt(b.limit - b.spent)} remaining.`,
    };
  });

  return (
    <aside>
      <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell size={15} className="text-indigo-600" />
            <h2 className="text-sm font-semibold text-slate-900">Alerts</h2>
          </div>
          {alertItems.length > 0 && (
            <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-semibold text-rose-600">
              {alertItems.length}
            </span>
          )}
        </div>

        {alertItems.length === 0 ? (
          <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-slate-200 bg-slate-50/50 px-4 py-8 text-center">
            <CheckCircle2 size={24} className="text-teal-500" />
            <p className="text-xs font-semibold text-slate-700">
              All budgets on track!
            </p>
            <p className="text-xs text-slate-400">
              No threshold alerts right now.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {alertItems.map((alert, i) => {
              const style = ALERT_STYLES[alert.type];
              return (
                <div key={i} className={`rounded-xl p-3.5 ${style.bg}`}>
                  <div className="flex gap-2.5">
                    <alert.Icon
                      size={15}
                      className={`mt-0.5 shrink-0 ${style.iconColor}`}
                    />
                    <div>
                      <p className={`text-xs font-semibold ${style.titleColor}`}>
                        {alert.title}
                      </p>
                      <p
                        className={`mt-1 text-xs leading-relaxed ${style.messageColor}`}
                      >
                        {alert.message}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
};

export default BudgetAlerts;
