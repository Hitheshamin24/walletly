import { Search, RotateCcw } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  setAccount,
  setCategory,
  setDate,
  setSearch,
  setType,
} from "../../state/filterSlice";
import { useDashboard } from "../../../../shared/hooks/useDashboard";

const TYPE_FILTERS = ["All", "Income", "Expense", "Transfer"];

const CATEGORY_OPTIONS = [
  { label: "All Categories", value: "" },
  { label: "Food", value: "food" },
  { label: "Transport", value: "transport" },
  { label: "Shopping", value: "shopping" },
  { label: "Bills & Utilities", value: "bills" },
  { label: "Entertainment", value: "entertainment" },
  { label: "Health", value: "health" },
  { label: "Education", value: "education" },
  { label: "Rent", value: "rent" },
  { label: "Salary", value: "salary" },
  { label: "Freelance", value: "freelance" },
  { label: "Business", value: "business" },
  { label: "Interest", value: "interest" },
  { label: "Investment", value: "investment" },
  { label: "Gift", value: "gift" },
  { label: "Refund", value: "refund" },
  { label: "Bank Transfer", value: "bank_transfer" },
  { label: "UPI Transfer", value: "upi_transfer" },
  { label: "Cash Withdrawal", value: "cash_withdrawal" },
  { label: "Cash Deposit", value: "cash_deposit" },
  { label: "Account Transfer", value: "account_transfer" },
  { label: "Other", value: "other" },
];

const selectClass =
  "h-9 rounded-lg border border-slate-200 bg-slate-50/60 px-3 pr-7 text-xs font-medium text-slate-700 outline-none cursor-pointer transition hover:border-slate-300 focus:border-teal-600 focus:bg-white focus:ring-2 focus:ring-teal-500/15";

const TransactionFilters = ({
  totalCount = 0,
  summary = { income: 0, expense: 0, net: 0 },
}) => {
  const { fmt } = useDashboard();
  const accounts = useSelector((state) => state.accounts.accounts);
  const transactions = useSelector((state) => state.transactions.transactions);
  const dispatch = useDispatch();
  const { type, account, date, category, search } = useSelector(
    (state) => state.filter,
  );

  const index = TYPE_FILTERS.findIndex(
    (ty) => ty.toLowerCase() === type.toLowerCase(),
  );
  const activeIndex = index === -1 ? 0 : index;

  const hasActiveFilter = Boolean(type || account || date || category || search);

  const resetFilters = () => {
    dispatch(setType(""));
    dispatch(setAccount(""));
    dispatch(setDate(""));
    dispatch(setCategory(""));
    dispatch(setSearch(""));
  };

  const monthOptions = [
    { label: "All Time", value: "" },
    ...Array.from(
      new Set(
        transactions.map((t) => t.transactionDate?.slice(0, 7)).filter(Boolean),
      ),
    )
      .sort((a, b) => b.localeCompare(a))
      .map((ym) => {
        const [year, month] = ym.split("-");
        const label = new Date(year, month - 1, 1).toLocaleString("en-GB", {
          month: "long",
          year: "numeric",
        });
        return { label, value: ym };
      }),
  ];

  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="flex flex-wrap items-center gap-2.5">
        {/* Month */}
        <select
          value={date}
          onChange={(e) => dispatch(setDate(e.target.value))}
          className={selectClass}
        >
          {monthOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Category */}
        <select
          value={category}
          onChange={(e) => dispatch(setCategory(e.target.value))}
          className={selectClass}
        >
          {CATEGORY_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Account */}
        <select
          value={account}
          onChange={(e) => dispatch(setAccount(e.target.value))}
          className={selectClass}
        >
          <option value="">All Accounts</option>
          {accounts.map((acc) => (
            <option key={acc.id} value={acc.id}>
              {acc.accountName}
            </option>
          ))}
        </select>

        {/* Search */}
        <div className="relative ml-auto w-full sm:w-64">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
            placeholder="Search notes, category, account..."
            className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50/60 pl-9 pr-3 text-xs text-slate-700 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-600 focus:bg-white focus:ring-2 focus:ring-teal-500/15"
          />
        </div>
      </div>

      {/* Type pills + live totals */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
        <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1">
          {TYPE_FILTERS.map((item, idx) => (
            <button
              key={item}
              onClick={() => dispatch(setType(item === "All" ? "" : item))}
              type="button"
              className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                activeIndex === idx
                  ? "bg-white text-teal-700 shadow-2xs"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          <span className="text-slate-500 tabular-nums">
            Inflow:{" "}
            <strong className="text-emerald-600">+{fmt(summary.income)}</strong>
          </span>
          <span className="text-slate-500 tabular-nums">
            Outflow:{" "}
            <strong className="text-rose-600">-{fmt(summary.expense)}</strong>
          </span>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="flex items-center gap-1 font-semibold text-teal-600 hover:underline"
            >
              <RotateCcw size={12} />
              Reset
            </button>
          )}
          <span className="rounded-md bg-slate-100 px-2 py-0.5 font-semibold text-slate-600 tabular-nums">
            {totalCount} row{totalCount !== 1 ? "s" : ""}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TransactionFilters;
