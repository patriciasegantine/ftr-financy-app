import { CircleArrowDown, CircleArrowUp, Wallet } from "lucide-react";
import { dashboardMock } from "./dashboard-mock";
import { SummaryCard } from "./summary-card";

export function DashboardPage() {
  const { balanceInCents, monthIncomeInCents, monthExpensesInCents } =
    dashboardMock;

  return (
    <>
      <h1 className="sr-only">Dashboard</h1>

      <div className="grid items-start gap-6 md:grid-cols-3">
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
    </>
  );
}
