import type { ApolloCache } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { isApiError } from "../lib/api-error";
import {
  CREATE_TRANSACTION,
  DELETE_TRANSACTION,
  UPDATE_TRANSACTION,
} from "./transactions-api";
import type { TransactionInput } from "./transaction.types";

// A change can move items between pages and changes every total, so the cached
// lists and summaries are dropped. Queries on screen fetch again, and the
// others when they are next opened.
function dropStaleLists(cache: ApolloCache) {
  for (const fieldName of [
    "transactions",
    "transactionSummary",
    "categories",
    "categorySummaries",
  ]) {
    cache.evict({ id: "ROOT_QUERY", fieldName });
  }
  cache.gc();
}

export function useTransactionMutations() {
  const options = { update: dropStaleLists };
  const [createMutation] = useMutation(CREATE_TRANSACTION, options);
  const [updateMutation] = useMutation(UPDATE_TRANSACTION, options);
  const [deleteMutation, { client }] = useMutation(DELETE_TRANSACTION, options);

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

  return { createTransaction, updateTransaction, deleteTransaction };
}
