import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router";
import {
  Search,
  LayoutDashboard,
  BarChart3,
  Landmark,
  ArrowLeftRight,
  Wallet,
  Target,
  Repeat,
  Plus,
  LogOut,
  CornerDownLeft,
} from "lucide-react";
import { useTransactionContext } from "../../context/TransactionFormContext";
import { useAuthHook } from "../../../features/auth/hooks/useAuthHook";

const CommandPalette = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();
  const { setShowTransactionModal } = useTransactionContext();
  const { logoutUser } = useAuthHook();

  const commands = useMemo(
    () => [
      {
        id: "new-tx",
        label: "New Transaction",
        hint: "Record income, expense, or transfer",
        group: "Actions",
        icon: Plus,
        run: () => setShowTransactionModal(true),
      },
      {
        id: "nav-dashboard",
        label: "Go to Dashboard",
        hint: "Financial overview & cash flow",
        group: "Navigation",
        icon: LayoutDashboard,
        run: () => navigate("/main/dashboard"),
      },
      {
        id: "nav-analytics",
        label: "Go to Analytics",
        hint: "Trends, insights & balance breakdown",
        group: "Navigation",
        icon: BarChart3,
        run: () => navigate("/main/analytics"),
      },
      {
        id: "nav-accounts",
        label: "Go to Accounts",
        hint: "Manage banks, cards & wallets",
        group: "Navigation",
        icon: Landmark,
        run: () => navigate("/main/accounts"),
      },
      {
        id: "nav-transactions",
        label: "Go to Transactions",
        hint: "Filter & edit ledger entries",
        group: "Navigation",
        icon: ArrowLeftRight,
        run: () => navigate("/main/transactions"),
      },
      {
        id: "nav-budgets",
        label: "Go to Budgets",
        hint: "Category limits & spending alerts",
        group: "Navigation",
        icon: Wallet,
        run: () => navigate("/main/budgets"),
      },
      {
        id: "nav-goals",
        label: "Go to Savings Goals",
        hint: "Track milestones & contributions",
        group: "Navigation",
        icon: Target,
        run: () => navigate("/main/goals"),
      },
      {
        id: "nav-recurring",
        label: "Go to Recurring",
        hint: "Subscriptions & upcoming bills",
        group: "Navigation",
        icon: Repeat,
        run: () => navigate("/main/recurring"),
      },
      {
        id: "logout",
        label: "Sign Out",
        hint: "Lock workspace & return to login",
        group: "Account",
        icon: LogOut,
        run: () => logoutUser(),
      },
    ],
    [navigate, setShowTransactionModal, logoutUser],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q),
    );
  }, [commands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setQuery("");
      return;
    }

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0,
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0
            ? (prev - 1 + filtered.length) % filtered.length
            : 0,
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, filtered, activeIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/50 px-4 pt-24 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xl"
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5">
          <Search size={16} className="shrink-0 text-slate-400" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or jump to a page..."
            className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />
          <kbd className="rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-semibold text-slate-400">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-xs text-slate-400">
              No matching commands found
            </p>
          ) : (
            filtered.map((cmd, index) => {
              const Icon = cmd.icon;
              const isSelected = index === activeIndex;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => {
                    cmd.run();
                    onClose();
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                    isSelected
                      ? "bg-teal-50 text-teal-900"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      isSelected
                        ? "bg-teal-600 text-white"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    <Icon size={15} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold">{cmd.label}</p>
                    <p className="truncate text-[11px] text-slate-400">
                      {cmd.hint}
                    </p>
                  </div>
                  {isSelected && (
                    <CornerDownLeft size={13} className="text-teal-600" />
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
