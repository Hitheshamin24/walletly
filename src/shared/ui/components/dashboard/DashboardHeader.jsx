import { Download, Plus } from "lucide-react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { useTransactionContext } from "../../../context/TransactionFormContext";

const DashboardHeader = () => {
  const user = useSelector((s) => s.auth.user);
  const transactions = useSelector((s) => s.transactions.transactions);
  const { setShowTransactionModal } = useTransactionContext();
  const firstName = user?.fullname?.split(" ")[0] ?? "there";

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  const handleExport = () => {
    if (!transactions.length) {
      toast.info("No transactions to export yet");
      return;
    }
    const headers = ["Date", "Type", "Category", "Account", "Method", "Amount", "Note"];
    const rows = transactions.map((t) => [
      t.transactionDate || "",
      t.transactionType || "",
      t.transactionCategory || "",
      t.transactionAccount || "",
      t.paymentMethod || "",
      t.amount ?? 0,
      `"${String(t.transactionNote || "").replace(/"/g, '""')}"`,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `walletly-transactions-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Transactions exported as CSV");
  };

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          {greeting}, {firstName}
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Here&apos;s a real-time snapshot of your balances, cash flow, and goals.
        </p>
      </div>

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={handleExport}
          className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 shadow-2xs transition hover:bg-slate-50"
        >
          <Download size={14} className="text-slate-500" />
          Export CSV
        </button>

        <button
          type="button"
          onClick={() => setShowTransactionModal(true)}
          className="flex h-9 items-center gap-1.5 rounded-lg bg-teal-600 px-3.5 text-xs font-semibold text-white shadow-sm shadow-teal-600/20 transition hover:bg-teal-700"
        >
          <Plus size={14} strokeWidth={2.5} />
          Add Transaction
        </button>
      </div>
    </div>
  );
};

export default DashboardHeader;
