import React, { useState, useEffect } from "react";
import Navbar from "../../shared/ui/components/Navbar";
import CommandPalette from "../../shared/ui/components/CommandPalette";
import { Outlet, useLocation } from "react-router";
import TransactionForm from "../../shared/ui/components/TransactionForm";
import {
  useTransactionContext,
  TransactionProvider,
} from "../../shared/context/TransactionFormContext";
import { Menu, X, Plus, Search } from "lucide-react";

const PAGE_LABELS = {
  dashboard: "Dashboard",
  analytics: "Analytics & Reports",
  accounts: "Accounts",
  transactions: "Transactions",
  budgets: "Budgets",
  goals: "Savings Goals",
  recurring: "Recurring",
};

const MainLayoutContent = () => {
  const { showTransactionModal, setShowTransactionModal } =
    useTransactionContext();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const segment =
    location.pathname.split("/").filter(Boolean).pop() || "dashboard";
  const pageTitle = PAGE_LABELS[segment] || "Overview";

  return (
    <div className="min-h-screen bg-[#f4f6f9] text-slate-900">
      {/* Mobile Top Header */}
      <div className="fixed top-0 left-0 z-30 flex h-14 w-full items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-md md:hidden">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-950 p-1">
            <img
              src="/walletlyLogo.png"
              alt="Walletly Logo"
              className="h-full w-full object-contain"
            />
          </div>
          <h1 className="text-sm font-bold tracking-tight text-slate-900">
            Walletly
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsCommandOpen(true)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
            aria-label="Open command search"
          >
            <Search size={15} />
          </button>
          <button
            type="button"
            onClick={() => setShowTransactionModal(true)}
            className="flex h-8 items-center gap-1 rounded-lg bg-teal-600 px-2.5 text-xs font-semibold text-white"
          >
            <Plus size={14} />
            Add
          </button>
          <button
            type="button"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 focus:outline-none"
            aria-label="Toggle sidebar"
          >
            {isSidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Sidebar Overlay for Mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-950/50 backdrop-blur-xs transition-opacity md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <Navbar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      <div className="md:pl-60">
        {/* Desktop Sticky Command Bar */}
        <header className="sticky top-0 z-20 hidden h-14 items-center justify-between border-b border-slate-200/80 bg-white/90 px-6 backdrop-blur-md md:flex lg:px-8">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-medium text-slate-400">Walletly</span>
            <span className="text-slate-300">/</span>
            <span className="font-semibold text-slate-800">{pageTitle}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsCommandOpen(true)}
              className="flex h-9 w-64 items-center justify-between rounded-lg border border-slate-200 bg-slate-50/80 px-3 text-xs text-slate-400 transition hover:border-slate-300 hover:bg-white hover:text-slate-600"
            >
              <span className="flex items-center gap-2">
                <Search size={13} />
                Quick jump or action...
              </span>
              <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-400">
                Ctrl K
              </kbd>
            </button>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 pb-12 pt-20 sm:px-6 md:pt-7 lg:px-8">
          <Outlet />
        </main>
      </div>

      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
      />

      {showTransactionModal && <TransactionForm />}
    </div>
  );
};

const MainLayout = () => (
  <TransactionProvider>
    <MainLayoutContent />
  </TransactionProvider>
);

export default MainLayout;
