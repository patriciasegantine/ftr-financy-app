import { Plus } from "lucide-react";
import { useState } from "react";
import { Navigate, useSearchParams } from "react-router";
import { ConfirmDialog } from "../../components/confirm-dialog/confirm-dialog";
import { LoadError } from "../../components/load-error/load-error";
import { PageHeader } from "../../components/page-header/page-header";
import { Spinner } from "../../components/spinner/spinner";
import type { Transaction } from "../../transactions/transaction.types";
import { useTransactionMutations } from "../../transactions/use-transaction-mutations";
import { useTransactions } from "../../transactions/use-transactions";
import { TransactionsFilters } from "./filters/transactions-filters";
import { TransactionsTable } from "./list/transactions-table";
import { TransactionsPagination } from "./list/transactions-pagination";
import { TransactionFormDialog } from "../../transactions/form/transaction-form-dialog";
import type { TransactionFormValues } from "../../transactions/form/transaction-form-schema";

function parsePage(value: string | null) {
  const page = Number(value);
  return Number.isInteger(page) && page > 0 ? page : 1;
}

export function TransactionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = parsePage(searchParams.get("page"));
  const { transactionPage, loading, error, refetch } = useTransactions(page);
  const { createTransaction, updateTransaction, deleteTransaction } =
    useTransactionMutations();

  const [isFormOpen, setIsFormOpen] = useState(false);
  // Kept after closing, so the title does not change during the closing animation.
  const [editing, setEditing] = useState<Transaction>();

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState<Transaction>();

  const newTransaction = {
    label: "New transaction",
    icon: <Plus />,
    onClick: () => openForm(),
  };

  function openForm(transaction?: Transaction) {
    setEditing(transaction);
    setIsFormOpen(true);
  }

  async function saveTransaction({ amount, ...values }: TransactionFormValues) {
    const input = { ...values, amountInCents: amount };
    if (editing) {
      await updateTransaction(editing.id, input);
    } else {
      await createTransaction(input);
    }
    setIsFormOpen(false);
  }

  function openDelete(transaction: Transaction) {
    setDeleting(transaction);
    setIsDeleteOpen(true);
  }

  async function confirmDelete(transaction: Transaction) {
    await deleteTransaction(transaction.id);
    setIsDeleteOpen(false);
  }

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
                Create your first transaction to track your income and expenses.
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
                onEdit={openForm}
                onDelete={openDelete}
              />
            </div>
          )}
        </div>
      </div>

      <TransactionFormDialog
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        transaction={editing}
        onSave={saveTransaction}
      />

      <ConfirmDialog
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        title="Delete transaction?"
        description={`“${deleting?.description}” will be deleted. This can't be undone.`}
        confirmLabel="Delete"
        onConfirm={() => deleting && confirmDelete(deleting)}
      />
    </>
  );
}
