import { addAccount } from "../../features/account/state/accountSlice";
import { addTransaction } from "../../features/transactions/state/transactionSlice";
import { addBudget } from "../../features/budget/state/budgetSlice";
import { addGoal } from "../../features/goals/state/goalSlice";
import { addRecurring } from "../../features/recurring/state/recurringSlice";

const isoDate = (daysAgo = 0) => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000)
    .toISOString()
    .split("T")[0];
};

const monthOffsetDate = (monthsAgo, day = 12) => {
  const now = new Date();
  const d = new Date(now.getFullYear(), now.getMonth() - monthsAgo, day);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000)
    .toISOString()
    .split("T")[0];
};

export const seedDemoWorkspace = (dispatch) => {
  const baseId = Date.now();

  const checking = {
    id: baseId + 1,
    accountType: "bank",
    accountName: "Mercury Checking",
    bank: "Mercury Bank",
    accountNo: "4829",
    initialBalance: 8500,
    currentBalance: 12480.5,
    color: "#14B8A6",
    currency: "$",
  };

  const savings = {
    id: baseId + 2,
    accountType: "bank",
    accountName: "High-Yield Savings",
    bank: "Marcus",
    accountNo: "9104",
    initialBalance: 18000,
    currentBalance: 22450,
    color: "#3B82F6",
    currency: "$",
  };

  const wallet = {
    id: baseId + 3,
    accountType: "wallet",
    accountName: "Apple Pay Wallet",
    bank: "",
    accountNo: "",
    initialBalance: 450,
    currentBalance: 640.25,
    color: "#6366F1",
    currency: "$",
  };

  [checking, savings, wallet].forEach((acc) => dispatch(addAccount(acc)));

  const sampleTx = [
    {
      id: baseId + 101,
      transactionType: "income",
      amount: 5800,
      transactionCategory: "salary",
      paymentMethod: "netbanking",
      transactionDate: isoDate(2),
      accountId: checking.id,
      transactionAccount: checking.accountName,
      transactionAccountNo: checking.accountNo,
      transactionNote: "Monthly Payroll Deposit",
    },
    {
      id: baseId + 102,
      transactionType: "expense",
      amount: 1450,
      transactionCategory: "rent",
      paymentMethod: "netbanking",
      transactionDate: isoDate(3),
      accountId: checking.id,
      transactionAccount: checking.accountName,
      transactionAccountNo: checking.accountNo,
      transactionNote: "Apartment Rent",
    },
    {
      id: baseId + 103,
      transactionType: "expense",
      amount: 218.4,
      transactionCategory: "food",
      paymentMethod: "card",
      transactionDate: isoDate(4),
      accountId: checking.id,
      transactionAccount: checking.accountName,
      transactionAccountNo: checking.accountNo,
      transactionNote: "Whole Foods Market",
    },
    {
      id: baseId + 104,
      transactionType: "expense",
      amount: 94.5,
      transactionCategory: "bills",
      paymentMethod: "upi",
      transactionDate: isoDate(5),
      accountId: checking.id,
      transactionAccount: checking.accountName,
      transactionAccountNo: checking.accountNo,
      transactionNote: "Fiber Internet & Cloud",
    },
    {
      id: baseId + 105,
      transactionType: "income",
      amount: 1250,
      transactionCategory: "freelance",
      paymentMethod: "netbanking",
      transactionDate: isoDate(8),
      accountId: savings.id,
      transactionAccount: savings.accountName,
      transactionAccountNo: savings.accountNo,
      transactionNote: "Product Design Sprint",
    },
    {
      id: baseId + 106,
      transactionType: "expense",
      amount: 68.25,
      transactionCategory: "transport",
      paymentMethod: "card",
      transactionDate: isoDate(9),
      accountId: wallet.id,
      transactionAccount: wallet.accountName,
      transactionAccountNo: wallet.accountNo,
      transactionNote: "City Transit & Rideshare",
    },
    {
      id: baseId + 107,
      transactionType: "expense",
      amount: 185,
      transactionCategory: "shopping",
      paymentMethod: "card",
      transactionDate: isoDate(11),
      accountId: checking.id,
      transactionAccount: checking.accountName,
      transactionAccountNo: checking.accountNo,
      transactionNote: "Desk Accessories",
    },
    // Prior months for Cash Flow trend
    {
      id: baseId + 108,
      transactionType: "income",
      amount: 5600,
      transactionCategory: "salary",
      paymentMethod: "netbanking",
      transactionDate: monthOffsetDate(1, 5),
      accountId: checking.id,
      transactionAccount: checking.accountName,
      transactionAccountNo: checking.accountNo,
      transactionNote: "Monthly Payroll Deposit",
    },
    {
      id: baseId + 109,
      transactionType: "expense",
      amount: 2420,
      transactionCategory: "rent",
      paymentMethod: "netbanking",
      transactionDate: monthOffsetDate(1, 10),
      accountId: checking.id,
      transactionAccount: checking.accountName,
      transactionAccountNo: checking.accountNo,
      transactionNote: "Housing & Utilities",
    },
    {
      id: baseId + 110,
      transactionType: "income",
      amount: 5400,
      transactionCategory: "salary",
      paymentMethod: "netbanking",
      transactionDate: monthOffsetDate(2, 5),
      accountId: checking.id,
      transactionAccount: checking.accountName,
      transactionAccountNo: checking.accountNo,
      transactionNote: "Monthly Payroll Deposit",
    },
    {
      id: baseId + 111,
      transactionType: "expense",
      amount: 2150,
      transactionCategory: "food",
      paymentMethod: "card",
      transactionDate: monthOffsetDate(2, 16),
      accountId: checking.id,
      transactionAccount: checking.accountName,
      transactionAccountNo: checking.accountNo,
      transactionNote: "Living Expenses",
    },
    {
      id: baseId + 112,
      transactionType: "income",
      amount: 6100,
      transactionCategory: "salary",
      paymentMethod: "netbanking",
      transactionDate: monthOffsetDate(3, 5),
      accountId: checking.id,
      transactionAccount: checking.accountName,
      transactionAccountNo: checking.accountNo,
      transactionNote: "Monthly Payroll & Bonus",
    },
    {
      id: baseId + 113,
      transactionType: "expense",
      amount: 2890,
      transactionCategory: "shopping",
      paymentMethod: "card",
      transactionDate: monthOffsetDate(3, 18),
      accountId: checking.id,
      transactionAccount: checking.accountName,
      transactionAccountNo: checking.accountNo,
      transactionNote: "Equipment Upgrade",
    },
  ];

  sampleTx.forEach((tx) => dispatch(addTransaction(tx)));

  const sampleBudgets = [
    {
      id: baseId + 201,
      name: "Food & Dining",
      category: "Food",
      limit: 600,
      period: "monthly",
      color: "#0f766e",
    },
    {
      id: baseId + 202,
      name: "Housing & Rent",
      category: "Rent",
      limit: 1500,
      period: "monthly",
      color: "#4f46e5",
    },
    {
      id: baseId + 203,
      name: "Shopping",
      category: "Shopping",
      limit: 250,
      period: "monthly",
      color: "#d97706",
    },
  ];
  sampleBudgets.forEach((b) => dispatch(addBudget(b)));

  const sampleGoals = [
    {
      id: baseId + 301,
      title: "6-Month Emergency Runway",
      targetAmount: 25000,
      savedAmount: 18500,
      deadline: "2027-06-30",
      color: "#0f766e",
      contributions: [
        { note: "Monthly auto-save", date: "01/12/2026", amount: 1500 },
      ],
    },
    {
      id: baseId + 302,
      title: "Japan Autumn Trip",
      targetAmount: 4500,
      savedAmount: 2950,
      deadline: "2027-10-15",
      color: "#4f46e5",
      contributions: [
        { note: "Bonus allocation", date: "15/11/2026", amount: 950 },
      ],
    },
  ];
  sampleGoals.forEach((g) => dispatch(addGoal(g)));

  const soonDate = isoDate(-3);
  const laterDate = isoDate(-12);
  const sampleRecurring = [
    {
      id: baseId + 401,
      name: "Figma & SaaS Suite",
      category: "Bills",
      amount: 45,
      type: "expense",
      frequency: "monthly",
      dayOfMonth: 18,
      nextDate: soonDate,
      color: "#4f46e5",
      paused: false,
    },
    {
      id: baseId + 402,
      name: "Apartment Lease",
      category: "Rent",
      amount: 1450,
      type: "expense",
      frequency: "monthly",
      dayOfMonth: 1,
      nextDate: laterDate,
      color: "#0f766e",
      paused: false,
    },
  ];
  sampleRecurring.forEach((r) => dispatch(addRecurring(r)));
};
