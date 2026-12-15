import React from "react";
import { Plus } from "lucide-react";

const PageHeader = ({ onAddAccount }) => {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Accounts
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your linked bank accounts, credit cards, investments, and wallets.
        </p>
      </div>

      <button
        type="button"
        onClick={onAddAccount}
        className="flex h-9 items-center gap-1.5 self-start rounded-lg bg-teal-600 px-3.5 text-xs font-semibold text-white shadow-sm shadow-teal-600/20 transition hover:bg-teal-700 sm:self-auto"
      >
        <Plus size={14} strokeWidth={2.5} />
        Add Account
      </button>
    </div>
  );
};

export default PageHeader;
