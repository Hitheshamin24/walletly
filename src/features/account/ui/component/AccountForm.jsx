import React, { useEffect } from "react";
import {
  X,
  Landmark,
  PiggyBank,
  CreditCard,
  TrendingUp,
  Check,
} from "lucide-react";
import { useAccountHook } from "../../hooks/useAccountsHook";

const AccountForm = ({ onClose, accountToEdit }) => {
  const {
    register,
    setValue,
    watch,
    handleAccounts,
    handleSubmit,
    handleError,
    reset,
  } = useAccountHook();

  const selectedType = watch("accountType");
  const selectedCurrency = watch("currency");

  useEffect(() => {
    if (accountToEdit) {
      reset({
        accountType: accountToEdit.accountType,
        accountName: accountToEdit.accountName,
        bank: accountToEdit.bank,
        accountNo: accountToEdit.accountNo,
        initialBalance:
          accountToEdit.initialBalance || accountToEdit.currentBalance,
        color: accountToEdit.color,
        currency: accountToEdit.currency,
      });
    } else {
      reset({
        accountType: "bank",
        accountName: "",
        bank: "",
        accountNo: "",
        initialBalance: "",
        color: "#3B82F6",
        currency: "$",
      });
    }
  }, [accountToEdit, reset]);

  const onSubmit = (data) => {
    handleAccounts(data, accountToEdit, onClose);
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
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-1.5">
              <img
                src="/walletlyLogo.png"
                alt="Walletly"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                {accountToEdit ? "Edit Account" : "Add New Account"}
              </h2>
              <p className="text-xs text-slate-500">
                Configure account balance &amp; currency
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={16} strokeWidth={2} />
          </button>
        </div>

        {/* Form Content */}
        <form
          onSubmit={handleSubmit(onSubmit, handleError)}
          id="account-form"
          className="space-y-4 px-5 py-5"
        >
          {/* Account Type Tabs */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Account Type
            </label>
            <div className="grid grid-cols-4 gap-1 rounded-xl bg-slate-100 p-1">
              {[
                { key: "bank", label: "Bank", icon: Landmark },
                { key: "wallet", label: "Wallet", icon: PiggyBank },
                { key: "credit", label: "Credit", icon: CreditCard },
                { key: "invest", label: "Invest", icon: TrendingUp },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setValue("accountType", tab.key)}
                    className={`flex h-9 items-center justify-center gap-1.5 rounded-lg text-xs transition ${
                      selectedType === tab.key
                        ? "bg-white font-semibold text-teal-700 shadow-xs"
                        : "font-medium text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    <Icon size={13} strokeWidth={2} />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Account Name */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              {selectedType === "wallet" ? "Wallet Name" : "Account Name"}
            </label>
            <input
              {...register("accountName", {
                required: "Account Name is required",
              })}
              type="text"
              placeholder="e.g. Chase Main Checking"
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15"
            />
          </div>

          {/* Institution & Last 4 Digits */}
          {selectedType !== "wallet" && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Bank / Institution
                </label>
                <input
                  {...register("bank", {
                    required: "bank Name is required",
                  })}
                  type="text"
                  placeholder="e.g. Chase Bank"
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Last 4 Digits
                </label>
                <input
                  {...register("accountNo", {
                    required: "Account No is required",
                    pattern: {
                      value: /^\d{4}$/,
                      message: "Account number must be exactly 4 digits",
                    },
                  })}
                  type="text"
                  maxLength={4}
                  placeholder="4920"
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 font-mono text-xs font-medium text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15"
                />
              </div>
            </div>
          )}

          {/* Starting Balance */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Starting Balance
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">
                {selectedCurrency || "$"}
              </span>
              <input
                {...register("initialBalance", {
                  required: "Initial balance is required",
                })}
                type="text"
                placeholder="0.00"
                className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-8 pr-3.5 text-sm font-medium text-slate-800 tabular-nums outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15"
              />
            </div>
          </div>

          {/* Color & Currency */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Card Accent
              </label>
              <select
                {...register("color", {
                  required: "select color ",
                })}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 outline-none transition hover:border-slate-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15"
              >
                <option value="#3B82F6">Blue</option>
                <option value="#14B8A6">Teal</option>
                <option value="#6366F1">Indigo</option>
                <option value="#EF4444">Red</option>
                <option value="#F59E0B">Amber</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Currency
              </label>
              <select
                {...register("currency", {
                  required: "select currency ",
                })}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 outline-none transition hover:border-slate-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15"
              >
                <option value="$">USD ($)</option>
                <option value="€">EUR (€)</option>
                <option value="£">GBP (£)</option>
                <option value="₹">INR (₹)</option>
              </select>
            </div>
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
            type="submit"
            form="account-form"
            className="flex h-9 items-center gap-1.5 rounded-lg bg-teal-600 px-4 text-xs font-semibold text-white shadow-sm shadow-teal-600/20 transition hover:bg-teal-700"
          >
            <Check size={14} strokeWidth={2.5} /> Save Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccountForm;
