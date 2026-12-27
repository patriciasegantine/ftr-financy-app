import { Plus } from "lucide-react";
import { PageHeader } from "../../components/page-header/page-header";
import { TransactionsFilters } from "./filters/transactions-filters";
import { TransactionsTable } from "./list/transactions-table";
import { TransactionsPagination } from "./list/transactions-pagination";
import { paginationMock, transactionsMock } from "./transactions-mock";

export function TransactionsPage() {
  const newTransaction = {
    label: "New transaction",
    icon: <Plus />,
    disabled: true,
  };

  return (
    <>
      <PageHeader
        title="Transactions"
        description="Manage all your financial transactions"
        action={newTransaction}
      />

      <div className="max-lg:mb-12 lg:mt-6">
        <TransactionsFilters action={newTransaction} />
        <div className="mt-4 lg:mt-6">
          <TransactionsTable
            transactions={transactionsMock}
            footer={<TransactionsPagination {...paginationMock} />}
          />
        </div>
      </div>
    </>
  );
}
