import { useMemo } from "react";
import TransactionHeader from "../component/TransactionHeader";
import TransactionFilters from "../component/TransactionFilters";
import TransactionTable from "../component/TransactionTable";
import { useTransactionContext } from "../../../../shared/context/TransactionFormContext";
import { useTransactionData } from "../../hooks/useTransactionHooks";
import { useSelector } from "react-redux";

const TransactionPage = () => {
  const { setShowTransactionModal, setEditingTransaction } =
    useTransactionContext();
  const { transactions } = useTransactionData();
  const { account, date, category, type, search } = useSelector(
    (state) => state.filter,
  );

  const filteredTransactions = useMemo(() => {
    const searchLower = search?.toLowerCase().trim();

    return [...transactions]
      .filter((transaction) => {
        const accountMatch = !account || transaction.accountId == account;
        const dateMatch = !date || transaction.transactionDate?.startsWith(date);
        const typeMatch =
          !type ||
          transaction.transactionType?.toLowerCase() === type.toLowerCase();
        const categoryMatch =
          !category ||
          transaction.transactionCategory?.toLowerCase() ===
            category.toLowerCase();
        const searchMatch =
          !searchLower ||
          transaction.paymentMethod?.toLowerCase().includes(searchLower) ||
          transaction.transactionNote?.toLowerCase().includes(searchLower) ||
          transaction.transactionCategory?.toLowerCase().includes(searchLower) ||
          transaction.transactionAccount?.toLowerCase().includes(searchLower);

        return (
          accountMatch && dateMatch && categoryMatch && typeMatch && searchMatch
        );
      })
      .sort((a, b) =>
        (b.transactionDate || "").localeCompare(a.transactionDate || "") ||
        (b.id || 0) - (a.id || 0),
      );
  }, [transactions, account, date, category, type, search]);

  const summary = useMemo(() => {
    let income = 0;
    let expense = 0;
    filteredTransactions.forEach((t) => {
      const amt = Number(t.amount) || 0;
      if (t.transactionType === "income") income += amt;
      else if (t.transactionType === "expense") expense += amt;
    });
    return { income, expense, net: income - expense };
  }, [filteredTransactions]);

  return (
    <div className="space-y-5">
      <TransactionHeader
        setShowTransactionModal={setShowTransactionModal}
        transactions={filteredTransactions}
      />
      <TransactionFilters
        totalCount={filteredTransactions.length}
        summary={summary}
      />
      <TransactionTable
        transactions={filteredTransactions}
        setEditingTransaction={setEditingTransaction}
        setShowTransactionModal={setShowTransactionModal}
      />
    </div>
  );
};

export default TransactionPage;
