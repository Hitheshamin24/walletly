import { EllipsisVertical, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { useAccountHook } from "../../hooks/useAccountsHook";

const TYPE_STYLES = {
  bank: {
    gradient: "from-teal-500 to-emerald-400",
    iconBg: "bg-teal-50 text-teal-600 ring-teal-600/10",
    badge: "bg-teal-50 text-teal-700",
  },
  wallet: {
    gradient: "from-violet-500 to-purple-400",
    iconBg: "bg-violet-50 text-violet-600 ring-violet-600/10",
    badge: "bg-violet-50 text-violet-700",
  },
  credit: {
    gradient: "from-rose-500 to-pink-400",
    iconBg: "bg-rose-50 text-rose-600 ring-rose-600/10",
    badge: "bg-rose-50 text-rose-700",
  },
  invest: {
    gradient: "from-amber-500 to-yellow-400",
    iconBg: "bg-amber-50 text-amber-600 ring-amber-600/10",
    badge: "bg-amber-50 text-amber-700",
  },
  investment: {
    gradient: "from-amber-500 to-yellow-400",
    iconBg: "bg-amber-50 text-amber-600 ring-amber-600/10",
    badge: "bg-amber-50 text-amber-700",
  },
};

const DEFAULT_STYLE = {
  gradient: "from-slate-400 to-slate-300",
  iconBg: "bg-slate-100 text-slate-500 ring-slate-600/10",
  badge: "bg-slate-100 text-slate-600",
};

const AccountCard = ({
  icon: Icon,
  onEdit,
  balanceLabel = "Available Balance",
  account,
}) => {
  const { deleteAccount } = useAccountHook();
  const [openMenuModal, setOpenMenuModal] = useState(false);

  const typeKey = account?.accountType?.toLowerCase();
  const styles = TYPE_STYLES[typeKey] ?? DEFAULT_STYLE;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
      <div className={`h-1.5 w-full bg-linear-to-r ${styles.gradient}`} />

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-3">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset ${styles.iconBg}`}
            >
              {Icon && <Icon size={17} strokeWidth={2} />}
            </div>

            <div className="min-w-0">
              <h3 className="truncate text-sm font-semibold text-slate-900">
                {account?.accountName}
              </h3>
              <span
                className={`mt-1 inline-block rounded-md px-2 py-0.5 text-[11px] font-medium capitalize ${styles.badge}`}
              >
                {account?.accountType}
              </span>
            </div>
          </div>

          {/* Menu */}
          <div className="relative shrink-0">
            <button
              onClick={() => setOpenMenuModal((prev) => !prev)}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              aria-label="Account options"
            >
              <EllipsisVertical size={16} />
            </button>

            {openMenuModal && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setOpenMenuModal(false)}
                />
                <div className="absolute right-0 top-9 z-50 w-32 overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-lg">
                  <button
                    type="button"
                    onClick={() => {
                      onEdit();
                      setOpenMenuModal(false);
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-slate-700 transition hover:bg-slate-50 hover:text-teal-700"
                  >
                    <Pencil size={13} strokeWidth={2} />
                    <span>Edit</span>
                  </button>

                  <div className="mx-2 my-0.5 border-t border-slate-100" />

                  <button
                    type="button"
                    onClick={() => {
                      deleteAccount(account);
                      setOpenMenuModal(false);
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-rose-600 transition hover:bg-rose-50"
                  >
                    <Trash2 size={13} strokeWidth={2} />
                    <span>Delete</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Balance section */}
        <div className="rounded-lg border border-slate-100 bg-slate-50/70 px-3.5 py-3">
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
            {balanceLabel}
          </p>
          <p className="mt-1 text-xl font-bold text-slate-900 tabular-nums">
            {account.currency}
            {(Number(account?.currentBalance) || 0).toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>
        </div>

        {/* Account footer */}
        <div className="mt-auto flex items-center justify-between text-xs text-slate-400">
          <span className="truncate">{account?.bank || "Walletly Ledger"}</span>
          {account?.accountNo && (
            <span className="font-mono text-xs text-slate-500">
              •••• {String(account.accountNo).slice(-4)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default AccountCard;
