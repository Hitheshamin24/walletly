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
  Sparkles,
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
    label: "Finance",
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
      className={`fixed left-0 top-0 z-40 flex h-screen w-60 flex-col border-r border-slate-800/90 bg-slate-950 px-3.5 py-5 text-slate-300 transition-transform duration-300 md:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* Brand Header */}
      <div className="mb-5 flex items-center gap-2.5 px-1.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 p-1.5 ring-1 ring-white/15">
          <img
            src="/walletlyLogo.png"
            alt="Walletly"
            className="h-full w-full object-contain"
          />
        </div>
        <div className="leading-tight">
          <div className="flex items-center gap-1.5">
            <h1 className="text-sm font-bold tracking-tight text-white">
              Walletly
            </h1>
            <span className="inline-flex items-center gap-0.5 rounded-full bg-teal-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-teal-300 ring-1 ring-inset ring-teal-400/25">
              <Sparkles size={9} />
              OS
            </span>
          </div>
          <p className="text-[11px] text-slate-400">Personal Workspace</p>
        </div>
      </div>

      {/* Primary Action */}
      <button
        onClick={() => setShowTransactionModal(true)}
        className="mb-6 flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-teal-500 px-3 text-xs font-semibold text-slate-950 shadow-sm shadow-teal-500/20 transition hover:bg-teal-400 active:scale-[0.99]"
      >
        <Plus size={15} strokeWidth={2.5} />
        New Transaction
      </button>

      {/* Navigation Groups */}
      <nav className="flex-1 space-y-6 overflow-y-auto">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <p className="mb-2 px-2.5 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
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
                          ? "bg-white/10 font-semibold text-white ring-1 ring-inset ring-white/10"
                          : "font-medium text-slate-400 hover:bg-white/5 hover:text-slate-100"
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
                              ? "text-teal-400"
                              : "text-slate-500 group-hover:text-slate-300"
                          }
                        />
                        <span>{item.name}</span>
                        {isActive && (
                          <span className="ml-auto h-1.5 w-1.5 rounded-full bg-teal-400" />
                        )}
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
      <div className="mt-4 border-t border-slate-800/80 pt-4">
        <div className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-900/70 p-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-500/20 text-xs font-bold text-teal-300 ring-1 ring-teal-400/20">
            {initials}
          </div>

          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-xs font-semibold text-slate-100">
              {user?.fullname || "Workspace User"}
            </p>
            <p className="truncate text-[11px] text-slate-400">
              {user?.email || "Personal Plan"}
            </p>
          </div>

          <button
            type="button"
            onClick={logoutUser}
            title="Sign out"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-800 hover:text-rose-400"
          >
            <LogOut size={14} />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Navbar;
