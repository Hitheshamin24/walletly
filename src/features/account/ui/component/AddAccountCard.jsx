import React from "react";
import { Plus } from "lucide-react";

const AddAccountCard = () => {
  return (
    <button
      type="button"
      className="flex h-full min-h-48 w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-white/60 p-6 text-center transition hover:border-teal-400 hover:bg-teal-50/30"
    >
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600 ring-1 ring-inset ring-teal-600/15">
        <Plus size={22} strokeWidth={2} />
      </div>

      <h3 className="text-sm font-semibold text-slate-800">Add Account</h3>

      <p className="mt-1 max-w-44 text-xs leading-relaxed text-slate-500">
        Connect a bank account, credit card, wallet, or investment.
      </p>
    </button>
  );
};

export default AddAccountCard;
