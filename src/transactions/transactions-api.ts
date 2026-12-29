import { gql, type TypedDocumentNode } from "@apollo/client";
import type {
  Transaction,
  TransactionFilter,
  TransactionInput,
} from "./transaction.types";

export const CATEGORY_NOT_FOUND = "CATEGORY_NOT_FOUND";

export interface TransactionPage {
  items: Transaction[];
  total: number;
  page: number;
  pageSize: number;
}

export const TRANSACTION_FIELDS = gql`
  fragment TransactionFields on Transaction {
    id
    description
    amountInCents
    type
    date
    category {
      id
      title
      icon
      color
    }
  }
`;

export const TRANSACTIONS: TypedDocumentNode<
  { transactions: TransactionPage },
  { page: number; pageSize: number; filter: TransactionFilter }
> = gql`
  query Transactions(
    $page: Int!
    $pageSize: Int!
    $filter: TransactionFilterInput
  ) {
    transactions(page: $page, pageSize: $pageSize, filter: $filter) {
      items {
        ...TransactionFields
      }
      total
      page
      pageSize
    }
  }
  ${TRANSACTION_FIELDS}
`;

export const CREATE_TRANSACTION: TypedDocumentNode<
  { createTransaction: Transaction },
  { input: TransactionInput }
> = gql`
  mutation CreateTransaction($input: TransactionInput!) {
    createTransaction(input: $input) {
      ...TransactionFields
    }
  }
  ${TRANSACTION_FIELDS}
`;

export const UPDATE_TRANSACTION: TypedDocumentNode<
  { updateTransaction: Transaction },
  { id: string; input: TransactionInput }
> = gql`
  mutation UpdateTransaction($id: ID!, $input: TransactionInput!) {
    updateTransaction(id: $id, input: $input) {
      ...TransactionFields
    }
  }
  ${TRANSACTION_FIELDS}
`;

export const DELETE_TRANSACTION: TypedDocumentNode<
  { deleteTransaction: boolean },
  { id: string }
> = gql`
  mutation DeleteTransaction($id: ID!) {
    deleteTransaction(id: $id)
  }
`;
