import { Plus } from "lucide-react";
import { Navigate, useSearchParams } from "react-router";
import { LoadError } from "../../components/load-error/load-error";
import { PageHeader } from "../../components/page-header/page-header";
import { Spinner } from "../../components/spinner/spinner";
import { useTransactions } from "../../transactions/use-transactions";
import { TransactionsFilters } from "./filters/transactions-filters";
import { TransactionsTable } from "./list/transactions-table";
import { TransactionsPagination } from "./list/transactions-pagination";

function parsePage(value: string | null) {
  const page = Number(value);
  return Number.isInteger(page) && page > 0 ? page : 1;
}

export function TransactionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = parsePage(searchParams.get("page"));
  const { transactionPage, loading, error, refetch } = useTransactions(page);

  const newTransaction = {
    label: "New transaction",
    icon: <Plus />,
    disabled: true,
  };

  function changePage(nextPage: number) {
    setSearchParams(nextPage === 1 ? {} : { page: String(nextPage) });
  }

  if (transactionPage) {
    const pageCount = Math.ceil(
      transactionPage.total / transactionPage.pageSize,
    );
    if (pageCount > 0 && page > pageCount) {
      return <Navigate to={`?page=${pageCount}`} replace />;
    }
  }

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
          {error ? (
            <LoadError
              title="We couldn't load your transactions"
              onRetry={() => refetch()}
            />
          ) : !transactionPage ? (
            <div className="flex justify-center py-16">
              <Spinner label="Loading transactions" />
            </div>
          ) : transactionPage.total === 0 ? (
            <div className="rounded-xl border border-gray-200 bg-white px-6 py-12 text-center">
              <p className="font-semibold text-gray-800">No transactions yet</p>
              <p className="mt-1 text-sm text-gray-600">
                Your income and expenses will appear here.
              </p>
            </div>
          ) : (
            <div aria-busy={loading}>
              <TransactionsTable
                transactions={transactionPage.items}
                footer={
                  <TransactionsPagination
                    page={page}
                    pageSize={transactionPage.pageSize}
                    total={transactionPage.total}
                    onPageChange={changePage}
                  />
                }
              />
            </div>
          )}
        </div>
      </div>
    </>
  );
}
