import { gql, type TypedDocumentNode } from "@apollo/client";
import type { Transaction } from "./transaction.types";

export interface TransactionPage {
  items: Transaction[];
  total: number;
  page: number;
  pageSize: number;
}

export const TRANSACTIONS: TypedDocumentNode<
  { transactions: TransactionPage },
  { page: number; pageSize: number }
> = gql`
  query Transactions($page: Int!, $pageSize: Int!) {
    transactions(page: $page, pageSize: $pageSize) {
      items {
        id
        description
        amountInCents
        type
        date
        category {
          title
          icon
          color
        }
      }
      total
      page
      pageSize
    }
  }
`;
