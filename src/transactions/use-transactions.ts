import { useQuery } from "@apollo/client/react";
import { TRANSACTIONS } from "./transactions-api";

const PAGE_SIZE = 10;

export function useTransactions(page: number) {
  const { data, previousData, loading, error, refetch } = useQuery(
    TRANSACTIONS,
    { variables: { page, pageSize: PAGE_SIZE } },
  );

  return {
    transactionPage: (data ?? previousData)?.transactions,
    loading,
    error,
    refetch,
  };
}
