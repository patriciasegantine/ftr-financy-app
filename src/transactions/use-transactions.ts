import type { ApolloCache } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";
import { isApiError } from "../lib/api-error";
import {
  CREATE_TRANSACTION,
  DELETE_TRANSACTION,
  TRANSACTIONS,
  UPDATE_TRANSACTION,
} from "./transactions-api";
import type { TransactionInput } from "./transaction.types";

const PAGE_SIZE = 10;

// A change can move items between pages and changes the category counts, so
// every cached page and the categories are dropped. Queries on screen fetch
// again, and the others when they are next opened.
function dropStaleLists(cache: ApolloCache) {
  cache.evict({ id: "ROOT_QUERY", fieldName: "transactions" });
  cache.evict({ id: "ROOT_QUERY", fieldName: "categories" });
  cache.gc();
}

export function useTransactions(page: number) {
  const { data, previousData, loading, error, refetch, client } = useQuery(
    TRANSACTIONS,
    { variables: { page, pageSize: PAGE_SIZE } },
  );
  const options = { update: dropStaleLists };
  const [createMutation] = useMutation(CREATE_TRANSACTION, options);
  const [updateMutation] = useMutation(UPDATE_TRANSACTION, options);
  const [deleteMutation] = useMutation(DELETE_TRANSACTION, options);

  async function createTransaction(input: TransactionInput) {
    await createMutation({ variables: { input } });
  }

  async function updateTransaction(id: string, input: TransactionInput) {
    await updateMutation({ variables: { id, input } });
  }

  async function deleteTransaction(id: string) {
    try {
      await deleteMutation({ variables: { id } });
    } catch (error) {
      // Already deleted, for example in another tab: the goal is met.
      if (!isApiError(error, "NOT_FOUND")) throw error;
      dropStaleLists(client.cache);
    }
  }

  return {
    transactionPage: (data ?? previousData)?.transactions,
    loading,
    error,
    refetch,
    createTransaction,
    updateTransaction,
    deleteTransaction,
  };
}
