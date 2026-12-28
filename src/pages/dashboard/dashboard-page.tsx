import { CircleArrowDown, CircleArrowUp, Wallet } from "lucide-react";
import { LoadError } from "../../components/load-error/load-error";
import { Spinner } from "../../components/spinner/spinner";
import { CategoriesSummary } from "./categories-summary";
import { RecentTransactions } from "./recent-transactions";
import { SummaryCard } from "./summary-card";
import { useDashboard } from "./use-dashboard";

export function DashboardPage() {
  const { dashboard, error, refetch } = useDashboard();

  if (error) {
    return (
      <LoadError
        title="We couldn't load your dashboard"
        onRetry={() => refetch()}
      />
    );
  }

  if (!dashboard) {
    return (
      <div className="flex justify-center py-16">
        <Spinner label="Loading dashboard" />
      </div>
    );
  }

  const { transactionSummary, transactions, categorySummaries } = dashboard;

  return (
    <>
      <h1 className="sr-only">Dashboard</h1>

      <div className="grid items-start gap-3 md:grid-cols-3 md:gap-6">
        <SummaryCard
          title="Total balance"
          icon={<Wallet className="text-purple-base" />}
          amountInCents={transactionSummary.balanceInCents}
        />
        <SummaryCard
          title="Monthly income"
          icon={<CircleArrowUp className="text-brand-base" />}
          amountInCents={transactionSummary.monthIncomeInCents}
        />
        <SummaryCard
          title="Monthly expenses"
          icon={<CircleArrowDown className="text-red-base" />}
          amountInCents={transactionSummary.monthExpensesInCents}
        />
      </div>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-3">
        <RecentTransactions
          transactions={transactions.items}
          className="lg:col-span-2"
        />
        <CategoriesSummary categories={categorySummaries} />
      </div>
    </>
  );
}
