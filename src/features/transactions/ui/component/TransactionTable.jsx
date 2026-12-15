import React, { useState, useEffect } from "react";
import {
  MoreHorizontal,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Receipt,
} from "lucide-react";
import {
  getCategoryStyle,
  getAmountStyle,
} from "../../constants/categoryConstants";
import { useTransactionData } from "../../hooks/useTransactionHooks";
import { useDashboard } from "../../../../shared/hooks/useDashboard";

const TABLE_HEADERS = [
  { label: "Date", align: "left" },
  { label: "Description", align: "left" },
  { label: "Category", align: "left" },
  { label: "Account", align: "left" },
  { label: "Method", align: "left" },
  { label: "Amount", align: "right" },
  { label: "Actions", align: "center", width: "w-16" },
];

const ITEMS_PER_PAGE = 10;

const TransactionTable = ({
  transactions = [],
  setEditingTransaction,
  setShowTransactionModal,
}) => {
  const [openMenuIndex, setOpenMenuIndex] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const { deleteTransaction } = useTransactionData();
  const { fmt } = useDashboard();

  const totalPages = Math.max(1, Math.ceil(transactions.length / ITEMS_PER_PAGE));

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedTransactions = transactions.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const startItem =
    transactions.length === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1;
  const endItem = Math.min(currentPage * ITEMS_PER_PAGE, transactions.length);

  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-200 bg-white py-16 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
          <Receipt size={20} />
        </div>
        <p className="mt-1 text-sm font-semibold text-slate-700">
          No matching transactions
        </p>
        <p className="text-xs text-slate-400">
          Adjust your filters or add a new transaction to see entries here.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-visible rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      {/* Desktop Table */}
      <div className="hidden overflow-visible md:block">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-slate-200/70 bg-slate-50/70">
              {TABLE_HEADERS.map(({ label, align, width }) => (
                <th
                  key={label}
                  className={`${width ?? ""} px-4 py-3.5 text-${align} text-[11px] font-semibold uppercase tracking-wider text-slate-500`}
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {paginatedTransactions.map((transaction, index) => (
              <tr
                key={`${transaction.id || index}-${transaction.transactionDate}`}
                className="group transition-colors hover:bg-slate-50/80"
              >
                <td className="whitespace-nowrap px-4 py-3.5 text-xs font-medium text-slate-500 tabular-nums">
                  {transaction.transactionDate}
                </td>

                <td className="px-4 py-3.5">
                  <p className="max-w-56 truncate text-xs font-semibold text-slate-800 group-hover:text-slate-950">
                    {transaction.transactionNote || "—"}
                  </p>
                </td>

                <td className="px-4 py-3.5">
                  {(() => {
                    const cat = getCategoryStyle(
                      transaction.transactionCategory,
                    );
                    return (
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize ${cat.badge}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${cat.dot}`}
                        />
                        {transaction.transactionCategory}
                      </span>
                    );
                  })()}
                </td>

                <td className="px-4 py-3.5">
                  <span className="inline-flex items-center rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                    {transaction.transactionAccount}
                  </span>
                </td>

                <td className="px-4 py-3.5 text-xs capitalize text-slate-500">
                  {transaction.paymentMethod}
                </td>

                <td className="px-4 py-3.5 text-right">
                  <span
                    className={`text-xs font-semibold tabular-nums ${getAmountStyle(
                      transaction.transactionType,
                    )}`}
                  >
                    {transaction.transactionType === "income"
                      ? "+"
                      : transaction.transactionType === "expense"
                        ? "-"
                        : ""}
                    {fmt(transaction.amount)}
                  </span>
                </td>

                <td className="relative px-4 py-3.5 text-center">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMenuIndex(openMenuIndex === index ? null : index)
                    }
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-transparent text-slate-400 transition hover:border-slate-200 hover:bg-white hover:text-slate-700"
                    aria-label="Transaction actions"
                  >
                    <MoreHorizontal size={15} />
                  </button>

                  {openMenuIndex === index && (
                    <>
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() => setOpenMenuIndex(null)}
                      />
                      <div className="absolute right-4 top-10 z-20 w-32 rounded-xl border border-slate-200 bg-white p-1 shadow-lg">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingTransaction(transaction);
                            setShowTransactionModal(true);
                            setOpenMenuIndex(null);
                          }}
                          className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                        >
                          <Pencil size={13} className="text-teal-600" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            deleteTransaction(transaction);
                            setOpenMenuIndex(null);
                          }}
                          className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50"
                        >
                          <Trash2 size={13} className="text-rose-500" />
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="divide-y divide-slate-100 md:hidden">
        {paginatedTransactions.map((transaction, index) => {
          const catStyle = getCategoryStyle(
            transaction.category || transaction.transactionCategory,
          );
          return (
            <div
              key={`${transaction.id || index}-${transaction.transactionDate}`}
              className="p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-800">
                    {transaction.transactionNote ||
                      transaction.transactionCategory}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400 tabular-nums">
                    {transaction.transactionDate}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <span
                    className={`whitespace-nowrap text-sm font-semibold tabular-nums ${getAmountStyle(
                      transaction.transactionType,
                    )}`}
                  >
                    {transaction.transactionType === "income"
                      ? "+"
                      : transaction.transactionType === "expense"
                        ? "-"
                        : ""}
                    {fmt(transaction.amount)}
                  </span>

                  <div className="relative">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMenuIndex(openMenuIndex === index ? null : index)
                      }
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
                    >
                      <MoreHorizontal size={15} />
                    </button>

                    {openMenuIndex === index && (
                      <>
                        <div
                          className="fixed inset-0 z-10"
                          onClick={() => setOpenMenuIndex(null)}
                        />
                        <div className="absolute right-0 top-8 z-20 w-32 rounded-xl border border-slate-200 bg-white p-1 shadow-lg">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingTransaction(transaction);
                              setShowTransactionModal(true);
                              setOpenMenuIndex(null);
                            }}
                            className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            <Pencil size={13} className="text-teal-600" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              deleteTransaction(transaction);
                              setOpenMenuIndex(null);
                            }}
                            className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50"
                          >
                            <Trash2 size={13} className="text-rose-500" />
                            Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${catStyle.badge}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${catStyle.dot}`} />
                  {transaction.category || transaction.transactionCategory}
                </span>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                  {transaction.account || transaction.transactionAccount}
                </span>
                <span className="text-[11px] capitalize text-slate-400">
                  {transaction.method || transaction.paymentMethod}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination Footer */}
      <TransactionPagination
        currentPage={currentPage}
        totalPages={totalPages}
        startItem={startItem}
        endItem={endItem}
        total={transactions.length}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

const TransactionPagination = ({
  currentPage,
  totalPages,
  startItem,
  endItem,
  total,
  onPageChange,
}) => {
  const getPageNumbers = () => {
    const pages = [];
    const start = Math.max(1, currentPage - 1);
    const end = Math.min(totalPages, start + 2);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  };

  return (
    <div className="flex flex-col gap-3 border-t border-slate-100 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs text-slate-500 tabular-nums">
        {total === 0 ? (
          "No transactions"
        ) : (
          <>
            Showing{" "}
            <span className="font-semibold text-slate-700">
              {startItem}–{endItem}
            </span>{" "}
            of <span className="font-semibold text-slate-700">{total}</span>{" "}
            results
          </>
        )}
      </p>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => onPageChange((p) => Math.max(1, p - 1))}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft size={14} />
        </button>

        {getPageNumbers().map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-semibold tabular-nums transition ${
              page === currentPage
                ? "bg-teal-600 text-white shadow-2xs"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {page}
          </button>
        ))}

        <button
          type="button"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange((p) => Math.min(totalPages, p + 1))}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default TransactionTable;
