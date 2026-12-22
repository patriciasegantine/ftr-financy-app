import { Plus } from "lucide-react";
import { Button } from "../../components/button/button";
import { PageHeader } from "../../components/page-header/page-header";
import { TransactionsFilters } from "./transactions-filters";
import { TransactionsTable } from "./transactions-table";
import { transactionsMock } from "./transactions-mock";

export function TransactionsPage() {
  return (
    <>
      <PageHeader
        title="Transactions"
        description="Manage all your financial transactions"
        action={
          // Disabled until the transaction form is built.
          <Button disabled className="shrink-0 max-sm:size-10 max-sm:px-0">
            <Plus />
            {/* Phones show only the icon; screen readers still read the text. */}
            <span className="max-sm:sr-only">New transaction</span>
          </Button>
        }
      />

      <div className="mt-8 flex flex-col gap-8">
        <TransactionsFilters />
        <TransactionsTable transactions={transactionsMock} />
      </div>
    </>
  );
}
