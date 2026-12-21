import { CircleArrowDown, CircleArrowUp, Wallet } from "lucide-react";
import { CategoriesSummary } from "./categories-summary";
import { dashboardMock } from "./dashboard-mock";
import { RecentTransactions } from "./recent-transactions";
import { SummaryCard } from "./summary-card";

export function DashboardPage() {
  const {
    balanceInCents,
    monthIncomeInCents,
    monthExpensesInCents,
    recentTransactions,
    categories,
  } = dashboardMock;

  return (
    <>
      <h1 className="sr-only">Dashboard</h1>

      <div className="grid items-start gap-3 md:grid-cols-3 md:gap-6">
        <SummaryCard
          title="Total balance"
          icon={<Wallet className="text-purple-base" />}
          amountInCents={balanceInCents}
        />
        <SummaryCard
          title="Monthly income"
          icon={<CircleArrowUp className="text-brand-base" />}
          amountInCents={monthIncomeInCents}
        />
        <SummaryCard
          title="Monthly expenses"
          icon={<CircleArrowDown className="text-red-base" />}
          amountInCents={monthExpensesInCents}
        />
      </div>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-3">
        <RecentTransactions
          transactions={recentTransactions}
          className="lg:col-span-2"
        />
        <CategoriesSummary categories={categories} />
      </div>
    </>
  );
}
