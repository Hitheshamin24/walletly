import React, { useEffect } from "react";
import { X, Check, Landmark, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router";
import { useTransactionContext } from "../../context/TransactionFormContext";
import { useTransactionForm } from "../../../features/transactions/hooks/useTransactionHooks";
import { useAccountHook } from "../../../features/account/hooks/useAccountsHook";

const QUICK_AMOUNTS = [25, 50, 100, 500];

const TransactionForm = () => {
  const navigate = useNavigate();
  const { setShowTransactionModal, editingTransaction, setEditingTransaction } =
    useTransactionContext();
  const { accounts } = useAccountHook();

  const {
    register,
    handleSubmit,
    handleTransaction,
    handleErrors,
    setValue,
    watch,
    reset,
  } = useTransactionForm();
  const selectedType = watch("transactionType");
  const selectedAccount = watch("transactionAccount");

  const account = accounts?.find(
    (val) => String(val.id) === String(selectedAccount),
  );

  const handleTypeChange = (type) => {
    setValue("transactionType", type);
    setValue("transactionCategory", "");
  };

  const onClose = () => {
    setShowTransactionModal(false);
    setEditingTransaction(null);
  };

  const onSubmit = (data) => {
    handleTransaction(data, editingTransaction, onClose);
  };

  useEffect(() => {
    if (editingTransaction) {
      reset({
        ...editingTransaction,
        transactionAccount: String(
          editingTransaction.accountId ?? accounts?.[0]?.id ?? "",
        ),
      });
    } else {
      reset({
        transactionType: "expense",
        transactionAccount: accounts?.[0]?.id ? String(accounts[0].id) : "",
        paymentMethod: "card",
        transactionDate: new Date(
          Date.now() - new Date().getTimezoneOffset() * 60000,
        )
          .toISOString()
          .split("T")[0],
      });
    }
  }, [editingTransaction, accounts, reset]);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950 p-1.5">
              <img
                src="/walletlyLogo.png"
                alt="Walletly"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                {editingTransaction ? "Update Transaction" : "New Transaction"}
              </h2>
              <p className="text-xs text-slate-500">
                {editingTransaction
                  ? "Modify ledger entry details"
                  : "Record income, expense, or transfer"}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={16} />
          </button>
        </div>

        {/* Missing Account Guard */}
        {(!accounts || accounts.length === 0) ? (
          <div className="px-6 py-8 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
              <Landmark size={22} />
            </div>
            <h3 className="text-sm font-semibold text-slate-900">
              Create an account first
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              Every transaction belongs to a bank account, card, or wallet so
              your balances stay accurate.
            </p>
            <div className="mt-5 flex justify-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="h-9 rounded-lg border border-slate-200 px-4 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate("/main/accounts");
                }}
                className="flex h-9 items-center gap-1.5 rounded-lg bg-teal-600 px-4 text-xs font-semibold text-white hover:bg-teal-700"
              >
                Go to Accounts
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Form */}
            <form
              id="transaction-form"
              onSubmit={handleSubmit(onSubmit, handleErrors)}
              className="space-y-4 px-5 py-5"
            >
              {/* Transaction Type */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Transaction Type
                </label>
                <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">
                  <button
                    onClick={() => handleTypeChange("expense")}
                    type="button"
                    className={`h-9 rounded-lg text-xs font-semibold transition-all ${
                      selectedType === "expense"
                        ? "bg-white text-rose-600 shadow-xs"
                        : "text-slate-500 hover:text-slate-700"
                    }`}
                  >
                    Expense
                  </button>

                  <button
                    onClick={() => handleTypeChange("income")}
                    type="button"
                    className={`h-9 rounded-lg text-xs font-semibold transition-all ${
                      selectedType === "income"
                        ? "bg-white text-emerald-600 shadow-xs"
                        : "text-slate-500 hover:text-slate-700"
                    }`}
                  >
                    Income
                  </button>

                  <button
                    onClick={() => handleTypeChange("transfer")}
                    type="button"
                    className={`h-9 rounded-lg text-xs font-semibold transition-all ${
                      selectedType === "transfer"
                        ? "bg-white text-blue-600 shadow-xs"
                        : "text-slate-500 hover:text-slate-700"
                    }`}
                  >
                    Transfer
                  </button>
                </div>
              </div>

              {/* Amount + Quick chips */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700">
                    Amount
                  </label>
                  <div className="flex items-center gap-1">
                    {QUICK_AMOUNTS.map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setValue("amount", String(amt))}
                        className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 transition hover:bg-teal-50 hover:text-teal-700"
                      >
                        {account?.currency || "$"}
                        {amt}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">
                    {account?.currency || "$"}
                  </span>
                  <input
                    {...register("amount", {
                      required: "Amount is required",
                    })}
                    type="number"
                    step="0.01"
                    min="0.01"
                    placeholder="0.00"
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-8 pr-3.5 text-sm font-medium text-slate-800 tabular-nums outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15"
                  />
                </div>
              </div>

              {/* Category + Payment Method */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Category
                  </label>
                  <select
                    {...register("transactionCategory", {
                      required: "Category is required",
                    })}
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 outline-none transition hover:border-slate-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15"
                  >
                    <option value="">Select category</option>

                    {selectedType === "expense" && (
                      <>
                        <option value="food">Food</option>
                        <option value="transport">Transport</option>
                        <option value="shopping">Shopping</option>
                        <option value="bills">Bills & Utilities</option>
                        <option value="entertainment">Entertainment</option>
                        <option value="health">Health</option>
                        <option value="education">Education</option>
                        <option value="rent">Rent</option>
                        <option value="other">Other</option>
                      </>
                    )}

                    {selectedType === "income" && (
                      <>
                        <option value="salary">Salary</option>
                        <option value="freelance">Freelance</option>
                        <option value="business">Business</option>
                        <option value="interest">Interest</option>
                        <option value="investment">Investment</option>
                        <option value="gift">Gift</option>
                        <option value="refund">Refund</option>
                        <option value="other">Other</option>
                      </>
                    )}

                    {selectedType === "transfer" && (
                      <>
                        <option value="bank_transfer">Bank Transfer</option>
                        <option value="upi_transfer">UPI Transfer</option>
                        <option value="cash_withdrawal">Cash Withdrawal</option>
                        <option value="cash_deposit">Cash Deposit</option>
                        <option value="account_transfer">
                          Account Transfer
                        </option>
                        <option value="other">Other</option>
                      </>
                    )}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Payment Method
                  </label>
                  <select
                    {...register("paymentMethod", {
                      required: "Payment method is required",
                    })}
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 outline-none transition hover:border-slate-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15"
                  >
                    <option value="">Select method</option>
                    <option value="cash">Cash</option>
                    <option value="upi">UPI</option>
                    <option value="netbanking">Net Banking</option>
                    <option value="card">Debit / Credit Card</option>
                  </select>
                </div>
              </div>

              {/* Date + Account */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Date
                  </label>
                  <input
                    {...register("transactionDate", {
                      required: "Date is required",
                    })}
                    type="date"
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 outline-none transition hover:border-slate-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Account
                  </label>
                  <select
                    {...register("transactionAccount", {
                      required: "Account is required",
                    })}
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 outline-none transition hover:border-slate-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15"
                  >
                    {accounts?.map((val) => (
                      <option key={val.id} value={val.id}>
                        {val.accountName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Notes{" "}
                  <span className="font-normal text-slate-400">(Optional)</span>
                </label>
                <textarea
                  {...register("transactionNote")}
                  placeholder="Add description, merchant, or tag..."
                  rows={2}
                  className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15"
                />
              </div>
            </form>

            {/* Footer */}
            <div className="flex justify-end gap-2.5 border-t border-slate-100 bg-slate-50/70 px-5 py-3.5">
              <button
                onClick={onClose}
                type="button"
                className="h-9 rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
              >
                Cancel
              </button>

              <button
                type="submit"
                form="transaction-form"
                className="flex h-9 items-center gap-1.5 rounded-lg bg-teal-600 px-4 text-xs font-semibold text-white shadow-sm shadow-teal-600/20 transition hover:bg-teal-700"
              >
                <Check size={14} strokeWidth={2.5} />
                {editingTransaction ? "Update Transaction" : "Save Transaction"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default TransactionForm;
