import { ChevronRight, ClipboardList } from "lucide-react";
import { useNavigate } from "react-router";
import { useDashboard } from "../../../hooks/useDashboard";
import { useTransactionContext } from "../../../context/TransactionFormContext";
import {
  getCategoryStyle,
  getAmountStyle,
} from "../../../../features/transactions/constants/categoryConstants";

const formatDate = (dateStr) => {
  if (!dateStr) return "";
  if (dateStr.includes("/")) {
    const [d, m, y] = dateStr.split("/");
    return new Date(`${y}-${m}-${d}`).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  }
  const [y, m, d] = dateStr.split("-");
  return new Date(`${y}-${m}-${d}`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
};

const RecentActivityCard = () => {
  const { recentActivity, fmt } = useDashboard();
  const { setEditingTransaction, setShowTransactionModal } =
    useTransactionContext();
  const navigate = useNavigate();

  const handleRowClick = (tx) => {
    setEditingTransaction(tx);
    setShowTransactionModal(true);
  };

  return (
    <div className="rounded-xl border border-zinc-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(24,24,27,0.04)]">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-zinc-900">
            Recent Activity
          </h3>
          <p className="mt-0.5 text-xs text-zinc-500">
            Click any entry to inspect or edit
          </p>
        </div>

        <button
          onClick={() => navigate("/main/transactions")}
          className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-indigo-600 transition hover:bg-indigo-50"
        >
          View all
          <ChevronRight size={14} />
        </button>
      </div>

      {recentActivity.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-zinc-200 bg-zinc-50/50 py-10 text-zinc-400">
          <ClipboardList size={26} className="text-zinc-300" />
          <p className="text-sm font-medium text-zinc-600">
            No transactions yet
          </p>
          <p className="text-xs text-zinc-400">
            Your recent activity will appear here once recorded
          </p>
        </div>
      ) : (
        <div className="divide-y divide-zinc-100">
          {recentActivity.map((t) => {
            const dotStyle = getCategoryStyle(t.transactionCategory);
            const amtStyle = getAmountStyle(t.transactionType);
            const sign =
              t.transactionType === "income"
                ? "+"
                : t.transactionType === "expense"
                  ? "-"
                  : "";
            return (
              <div
                key={t.id}
                onClick={() => handleRowClick(t)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && handleRowClick(t)}
                className="-mx-2 flex items-center gap-3.5 rounded-lg px-2.5 py-3 transition hover:bg-zinc-50"
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${dotStyle.badge}`}
                >
                  <span className={`h-2.5 w-2.5 rounded-full ${dotStyle.dot}`} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-zinc-800">
                    {t.transactionNote || t.transactionCategory || "Transaction"}
                  </p>
                  <p className="mt-0.5 text-xs capitalize text-zinc-400">
                    {t.transactionCategory} · {t.transactionAccount} ·{" "}
                    {formatDate(t.transactionDate)}
                  </p>
                </div>

                <span className={`text-sm tabular-nums ${amtStyle}`}>
                  {sign}
                  {fmt(t.amount)}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default RecentActivityCard;
