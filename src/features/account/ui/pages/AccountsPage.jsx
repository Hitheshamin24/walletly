import { Landmark, CreditCard, TrendingUp, PiggyBank } from "lucide-react";
import PageHeader from "../component/PageHeader";
import NetWorthCard from "../component/NetWorthCard";
import DistributionCard from "../component/DistributionCard";
import AccountCard from "../component/AccountCard";
import AddAccountCard from "../component/AddAccountCard";
import AccountForm from "../component/AccountForm";
import { useSelector } from "react-redux";
import { useState } from "react";

const ACCOUNT_TYPE_ICONS = {
  bank: Landmark,
  wallet: PiggyBank,
  credit: CreditCard,
};

const AccountsPage = () => {
  const accounts = useSelector((state) => state.accounts.accounts);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState(null);

  const openNewAccount = () => {
    setSelectedAccount(null);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <PageHeader onAddAccount={openNewAccount} />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <NetWorthCard />
        <DistributionCard />
      </div>

      <div>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Linked Accounts
            </h2>
            <p className="text-xs text-slate-500">
              {accounts.length} active account{accounts.length !== 1 ? "s" : ""} connected to your workspace
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {accounts.map((account) => (
            <AccountCard
              key={account.id || account.accountNo}
              account={account}
              icon={ACCOUNT_TYPE_ICONS[account.accountType] ?? TrendingUp}
              onEdit={() => {
                setSelectedAccount(account);
                setIsModalOpen(true);
              }}
            />
          ))}
          <div onClick={openNewAccount} className="h-full">
            <AddAccountCard />
          </div>
        </div>
      </div>

      {isModalOpen && (
        <AccountForm
          accountToEdit={selectedAccount}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedAccount(null);
          }}
        />
      )}
    </div>
  );
};

export default AccountsPage;
