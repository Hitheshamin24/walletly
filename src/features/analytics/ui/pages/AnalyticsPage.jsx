import { useState } from "react";
import AnalyticsHeader from "../components/AnalyticsHeader";
import AIInsightBanner from "../components/AIInsightBanner";
import SummaryCards from "../components/SummaryCards";
import ChartsRow from "../components/ChartsRow";
import BalanceDistribution from "../components/BalanceDistribution";
import { useAnalyticsHook } from "../../hooks/useAnalyticsHook";

const AnalyticsPage = () => {
  const [period, setPeriod] = useState("Monthly");
  const {
    balanceDistribution,
    summaryCards,
    categoryBreakdown,
    cashFlowChartData,
    aiInsight,
    currencySymbol,
    fmt,
  } = useAnalyticsHook(period);

  return (
    <div className="space-y-6">
      <AnalyticsHeader period={period} onPeriodChange={setPeriod} />
      <AIInsightBanner insight={aiInsight} />
      <SummaryCards cards={summaryCards} />
      <ChartsRow
        cashFlowData={cashFlowChartData}
        categories={categoryBreakdown}
        currencySymbol={currencySymbol}
        fmt={fmt}
        period={period}
      />
      <BalanceDistribution distribution={balanceDistribution} />
    </div>
  );
};

export default AnalyticsPage;
