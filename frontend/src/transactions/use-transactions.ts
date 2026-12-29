import { useQuery } from "@apollo/client/react";
import { TRANSACTIONS } from "./transactions-api";
import type { TransactionFilter } from "./transaction.types";

const PAGE_SIZE = 10;

export function useTransactions(page: number, filter: TransactionFilter) {
  const { data, previousData, loading, error, refetch } = useQuery(
    TRANSACTIONS,
    { variables: { page, pageSize: PAGE_SIZE, filter } },
  );

  return {
    transactionPage: (data ?? previousData)?.transactions,
    loading,
    error,
    refetch,
  };
}
