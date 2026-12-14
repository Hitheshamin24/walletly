import {
  LayoutDashboard,
  ArrowLeftRight,
  Landmark,
  Wallet,
  Target,
  BarChart3,
  Repeat,
  LogOut,
  Plus,
} from "lucide-react";
import { NavLink } from "react-router";
import { useSelector } from "react-redux";
import { useTransactionContext } from "../../context/TransactionFormContext";
import { useAuthHook } from "../../../features/auth/hooks/useAuthHook";

const NAV_GROUPS = [
  {
    label: "Overview",
    items: [
      { name: "Dashboard", icon: LayoutDashboard, path: "dashboard" },
      { name: "Analytics", icon: BarChart3, path: "analytics" },
    ],
  },
  {
    label: "Manage",
    items: [
      { name: "Accounts", icon: Landmark, path: "accounts" },
      { name: "Transactions", icon: ArrowLeftRight, path: "transactions" },
      { name: "Budgets", icon: Wallet, path: "budgets" },
      { name: "Goals", icon: Target, path: "goals" },
      { name: "Recurring", icon: Repeat, path: "recurring" },
    ],
  },
];

const Navbar = ({ isOpen }) => {
  const { setShowTransactionModal } = useTransactionContext();
  const { logoutUser } = useAuthHook();
  const user = useSelector((state) => state.auth.user);

  const initials = (user?.fullname || "U")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join("");

  return (
    <aside
      className={`fixed left-0 top-0 z-40 flex h-screen w-60 flex-col border-r border-zinc-200/80 bg-white px-3.5 py-5 text-zinc-600 transition-transform duration-300 md:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* Brand Header */}
      <div className="mb-5 flex items-center gap-2.5 px-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200/80 bg-zinc-50 p-1">
          <img
            src="/walletlyLogo.png"
            alt="Walletly"
            className="h-full w-full object-contain"
          />
        </div>
        <span className="text-base font-bold tracking-tight text-zinc-900">
          Walletly
        </span>
      </div>

      {/* Primary Action */}
      <button
        onClick={() => setShowTransactionModal(true)}
        className="mb-6 flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3 text-xs font-semibold text-white shadow-xs shadow-indigo-600/20 transition hover:bg-indigo-700 active:scale-[0.99]"
      >
        <Plus size={15} strokeWidth={2.5} />
        New Transaction
      </button>

      {/* Navigation Groups */}
      <nav className="flex-1 space-y-6 overflow-y-auto">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <p className="mb-2 px-2.5 text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
              {group.label}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    to={item.path}
                    key={item.name}
                    className={({ isActive }) =>
                      `group flex h-9 w-full items-center gap-2.5 rounded-lg px-2.5 text-[13px] transition-all ${
                        isActive
                          ? "bg-indigo-50 font-semibold text-indigo-700"
                          : "font-medium text-zinc-600 hover:bg-zinc-100/80 hover:text-zinc-900"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <Icon
                          size={16}
                          strokeWidth={isActive ? 2.2 : 1.8}
                          className={
                            isActive
                              ? "text-indigo-600"
                              : "text-zinc-400 group-hover:text-zinc-600"
                          }
                        />
                        <span>{item.name}</span>
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom User Profile */}
      <div className="mt-4 border-t border-zinc-100 pt-4">
        <div className="flex items-center gap-2.5 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-xs font-semibold text-white">
            {initials}
          </div>

          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-xs font-semibold text-zinc-900">
              {user?.fullname}
            </p>
            <p className="truncate text-[11px] text-zinc-500">{user?.email}</p>
          </div>

          <button
            type="button"
            onClick={logoutUser}
            title="Sign out"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-white hover:text-rose-600 hover:shadow-2xs"
          >
            <LogOut size={14} />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Navbar;
