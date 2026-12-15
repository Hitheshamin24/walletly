import React, { useState, useEffect } from "react";
import Navbar from "../../shared/ui/components/Navbar";
import { Outlet, useLocation } from "react-router";
import TransactionForm from "../../shared/ui/components/TransactionForm";
import {
  useTransactionContext,
  TransactionProvider,
} from "../../shared/context/TransactionFormContext";
import { Menu, X, Plus, Calendar } from "lucide-react";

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
  const location = useLocation();

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  const segment = location.pathname.split("/").filter(Boolean).pop() || "dashboard";
  const pageTitle = PAGE_LABELS[segment] || "Overview";
  const todayLabel = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Mobile Top Header */}
      <div className="fixed top-0 left-0 z-30 flex h-14 w-full items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-md md:hidden">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-1">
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
          className="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-xs transition-opacity md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <Navbar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      <div className="md:pl-64">
        {/* Desktop Top Utility Bar */}
        <div className="sticky top-0 z-20 hidden h-14 items-center justify-between border-b border-slate-200/80 bg-white/85 px-6 backdrop-blur-md md:flex lg:px-8">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-medium text-slate-400">Workspace</span>
            <span className="text-slate-300">/</span>
            <span className="font-semibold text-slate-800">{pageTitle}</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-500">
              <Calendar size={13} className="text-slate-400" />
              <span>{todayLabel}</span>
            </div>
          </div>
        </div>

        <main className="mx-auto max-w-7xl px-4 pb-10 pt-20 sm:px-6 md:pt-7 lg:px-8">
          <Outlet />
        </main>
      </div>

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
