import { useMemo } from "react";
import { useSelector } from "react-redux";
import { useDashboard } from "../../../shared/hooks/useDashboard";
import { Utensils, Wallet, CreditCard } from "lucide-react";

const parseDate = (dateStr) => {
  if (!dateStr) return null;
  if (dateStr.includes("-")) {
    const [y, m, d] = dateStr.split("-");
    return new Date(Number(y), Number(m) - 1, Number(d || 1));
  }
  const [d, m, y] = dateStr.split("/");
  return new Date(Number(y), Number(m) - 1, Number(d || 1));
};

const getMonthKey = (dateStr) => {
  const d = parseDate(dateStr);
  if (!d || Number.isNaN(d.getTime())) return null;
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
};

const CATEGORY_COLORS = [
  "bg-teal-600",
  "bg-rose-400",
  "bg-blue-500",
  "bg-orange-400",
  "bg-indigo-500",
];

const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export const useAnalyticsHook = (period = "Monthly") => {
  const { transactions } = useSelector((s) => s.transactions);
  const { accounts } = useSelector((s) => s.accounts);
  const { fmt, currencySymbol } = useDashboard();

  const now = useMemo(() => new Date(), []);
  const thisMonthStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const lastMonthStr = `${lastMonthDate.getFullYear()}-${String(lastMonthDate.getMonth() + 1).padStart(2, "0")}`;

  // 1. Balance Distribution
  const balanceDistribution = useMemo(() => {
    const totalBalance = accounts.reduce(
      (sum, a) => sum + (Number(a.currentBalance) || 0),
      0,
    );
    const balanceItems = accounts
      .map((a) => ({
        name: a.accountName,
        amount: fmt(Number(a.currentBalance) || 0),
        rawAmount: Number(a.currentBalance) || 0,
        percentage:
          totalBalance > 0
            ? `${Math.round(((Number(a.currentBalance) || 0) / totalBalance) * 100)}%`
            : "0%",
        color: a.color || "#0d9488",
      }))
      .sort((a, b) => b.rawAmount - a.rawAmount);

    let gradientStr = "";
    if (totalBalance === 0) {
      gradientStr = "conic-gradient(#e2e8f0 0deg 360deg)";
    } else {
      let currentDeg = 0;
      const gradientParts = balanceItems.map((item) => {
        const pDeg = (Math.max(0, item.rawAmount) / totalBalance) * 360;
        const start = currentDeg;
        const end = currentDeg + pDeg;
        currentDeg = end;
        return `${item.color} ${start}deg ${end}deg`;
      });
      gradientStr = `conic-gradient(${gradientParts.join(", ")})`;
    }

    return { totalBalance, balanceItems, gradientStr };
  }, [accounts, fmt]);

  // 2. Summary Cards (filtered by period window)
  const summaryCards = useMemo(() => {
    let highestExpense = { name: "None", amount: 0 };
    let topIncome = { name: "None", amount: 0 };
    let totalExpense = 0;

    const cutoff = new Date(now);
    let divisor = Math.max(1, now.getDate());
    if (period === "Weekly") {
      cutoff.setDate(cutoff.getDate() - 7);
      divisor = 7;
    } else if (period === "Yearly") {
      cutoff.setFullYear(cutoff.getFullYear(), 0, 1);
      divisor = Math.max(
        1,
        Math.ceil((now - cutoff) / (1000 * 60 * 60 * 24)),
      );
    } else {
      cutoff.setDate(1);
    }
    cutoff.setHours(0, 0, 0, 0);

    transactions.forEach((t) => {
      const d = parseDate(t.transactionDate);
      if (!d || d < cutoff) return;
      const amt = Number(t.amount) || 0;

      if (t.transactionType === "expense") {
        totalExpense += amt;
        const cat = t.transactionCategory || "Other";
        if (amt > highestExpense.amount) {
          highestExpense = {
            name: t.transactionNote || t.transactionName || cat,
            amount: amt,
          };
        }
      } else if (t.transactionType === "income") {
        if (amt > topIncome.amount) {
          topIncome = {
            name: t.transactionNote || t.transactionName || t.transactionCategory || "Income",
            amount: amt,
          };
        }
      }
    });

    const avgPerDay = divisor > 0 ? totalExpense / divisor : 0;

    return [
      {
        title: "HIGHEST EXPENSE",
        name: highestExpense.name,
        amount: fmt(highestExpense.amount),
        icon: Utensils,
        iconBg: "bg-rose-50",
        iconColor: "text-rose-500",
      },
      {
        title: "TOP INCOME",
        name: topIncome.name,
        amount: fmt(topIncome.amount),
        icon: Wallet,
        iconBg: "bg-teal-50",
        iconColor: "text-teal-600",
      },
      {
        title: "AVG. / DAY",
        name: `${period} Spending Rate`,
        amount: fmt(avgPerDay),
        icon: CreditCard,
        iconBg: "bg-slate-100",
        iconColor: "text-slate-600",
      },
    ];
  }, [transactions, period, fmt, now]);

  // 3. Category Breakdown (vs Last Month)
  const categoryBreakdown = useMemo(() => {
    const thisMonthCats = {};
    const lastMonthCats = {};
    let thisMonthTotal = 0;

    transactions.forEach((t) => {
      if (t.transactionType !== "expense") return;
      const key = getMonthKey(t.transactionDate);
      const cat = t.transactionCategory || "Other";
      const amt = Number(t.amount) || 0;

      if (key === thisMonthStr) {
        thisMonthCats[cat] = (thisMonthCats[cat] ?? 0) + amt;
        thisMonthTotal += amt;
      } else if (key === lastMonthStr) {
        lastMonthCats[cat] = (lastMonthCats[cat] ?? 0) + amt;
      }
    });

    return Object.entries(thisMonthCats)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([name, amount], i) => {
        const lastAmt = lastMonthCats[name] || 0;
        const diff = amount - lastAmt;
        let changeText = "Same as last month";
        let changeType = "neutral";

        if (lastAmt > 0) {
          const pctChange = Math.round((Math.abs(diff) / lastAmt) * 100);
          if (diff > 0) {
            changeText = `${pctChange}% higher`;
            changeType = "higher";
          } else if (diff < 0) {
            changeText = `${pctChange}% lower`;
            changeType = "lower";
          }
        } else if (amount > 0 && lastAmt === 0) {
          changeText = "New this month";
          changeType = "higher";
        }

        return {
          name,
          rawAmount: amount,
          amount: fmt(amount),
          percentage:
            thisMonthTotal > 0
              ? Math.round((amount / thisMonthTotal) * 100)
              : 0,
          color: CATEGORY_COLORS[i % CATEGORY_COLORS.length],
          changeText,
          changeType,
        };
      });
  }, [transactions, thisMonthStr, lastMonthStr, fmt]);

  // 4. Cash Flow Data for Chart (respects Weekly / Monthly / Yearly)
  const cashFlowChartData = useMemo(() => {
    let buckets = [];

    if (period === "Weekly") {
      // Last 6 weeks
      for (let i = 5; i >= 0; i--) {
        const end = new Date(now);
        end.setDate(now.getDate() - i * 7);
        end.setHours(23, 59, 59, 999);
        const start = new Date(end);
        start.setDate(end.getDate() - 6);
        start.setHours(0, 0, 0, 0);
        buckets.push({
          key: `w-${i}`,
          month: start.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          }),
          start,
          end,
          income: 0,
          expense: 0,
        });
      }
      transactions.forEach((t) => {
        const d = parseDate(t.transactionDate);
        if (!d) return;
        const entry = buckets.find((b) => d >= b.start && d <= b.end);
        if (!entry) return;
        const amt = Number(t.amount) || 0;
        if (t.transactionType === "income") entry.income += amt;
        else if (t.transactionType === "expense") entry.expense += amt;
      });
    } else if (period === "Yearly") {
      // Last 4 years
      const currentYear = now.getFullYear();
      for (let i = 3; i >= 0; i--) {
        const yr = String(currentYear - i);
        buckets.push({
          key: yr,
          month: yr,
          income: 0,
          expense: 0,
        });
      }
      transactions.forEach((t) => {
        const d = parseDate(t.transactionDate);
        if (!d) return;
        const entry = buckets.find((b) => b.key === String(d.getFullYear()));
        if (!entry) return;
        const amt = Number(t.amount) || 0;
        if (t.transactionType === "income") entry.income += amt;
        else if (t.transactionType === "expense") entry.expense += amt;
      });
    } else {
      // Last 6 months
      for (let i = 5; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        buckets.push({
          key: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`,
          month: MONTH_NAMES[d.getMonth()],
          income: 0,
          expense: 0,
        });
      }
      transactions.forEach((t) => {
        const key = getMonthKey(t.transactionDate);
        const entry = buckets.find((m) => m.key === key);
        if (!entry) return;
        const amt = Number(t.amount) || 0;
        if (t.transactionType === "income") entry.income += amt;
        else if (t.transactionType === "expense") entry.expense += amt;
      });
    }

    let maxVal = 0;
    buckets.forEach((m) => {
      if (m.income > maxVal) maxVal = m.income;
      if (m.expense > maxVal) maxVal = m.expense;
    });

    let chartMax = Math.ceil(maxVal / 1000) * 1000;
    if (chartMax === 0) chartMax = 1000;

    const yLabels = [];
    for (let i = 5; i >= 0; i--) {
      yLabels.push((chartMax / 5) * i);
    }

    return { months: buckets, chartMax, yLabels };
  }, [transactions, period, now]);

  // 5. AI Insight logic
  const aiInsight = useMemo(() => {
    let highestIncrease = { cat: null, pct: 0 };
    categoryBreakdown.forEach((c) => {
      if (c.changeType === "higher" && c.rawAmount > 50) {
        const valStr = c.changeText
          .replace("% higher", "")
          .replace("New this month", "100");
        const pct = parseInt(valStr, 10) || 0;
        if (pct > highestIncrease.pct) {
          highestIncrease = { cat: c.name, pct };
        }
      }
    });

    if (highestIncrease.cat) {
      return {
        title: "AI Insight",
        level: "HIGH",
        levelColor: "text-rose-600 bg-rose-100",
        message: `Your spending on ${highestIncrease.cat} is ${highestIncrease.pct}% higher than last month. Consider trimming it to stay aligned with your targets.`,
      };
    }

    const latestBucket =
      cashFlowChartData.months[cashFlowChartData.months.length - 1];
    const income = latestBucket?.income ?? 0;
    const expense = latestBucket?.expense ?? 0;

    if (income > 0) {
      const savingsRate = ((income - expense) / income) * 100;
      if (savingsRate > 20) {
        return {
          title: "AI Insight",
          level: "GOOD",
          levelColor: "text-teal-700 bg-teal-100",
          message: `Strong cash discipline! Your ${period.toLowerCase()} savings rate is ${Math.round(savingsRate)}%. Keep routing surplus into your savings goals.`,
        };
      }
    }

    return {
      title: "AI Insight",
      level: "STEADY",
      levelColor: "text-blue-600 bg-blue-100",
      message:
        "Your spending pace looks steady. Continue logging transactions to surface deeper category trends.",
    };
  }, [categoryBreakdown, cashFlowChartData, period]);

  return {
    balanceDistribution,
    summaryCards,
    categoryBreakdown,
    cashFlowChartData,
    aiInsight,
    fmt,
    currencySymbol,
  };
};
