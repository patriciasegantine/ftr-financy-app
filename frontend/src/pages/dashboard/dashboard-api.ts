import { gql, type TypedDocumentNode } from "@apollo/client";
import { TRANSACTION_FIELDS } from "../../transactions/transactions-api";
import type { DashboardData } from "./dashboard.types";

export const DASHBOARD: TypedDocumentNode<DashboardData, { month: string }> =
  gql`
    query Dashboard($month: String!) {
      transactionSummary(month: $month) {
        balanceInCents
        monthIncomeInCents
        monthExpensesInCents
      }
      transactions(page: 1, pageSize: 10) {
        items {
          ...TransactionFields
        }
      }
      categorySummaries(limit: 10) {
        id
        title
        color
        transactionCount
        totalInCents
      }
    }
    ${TRANSACTION_FIELDS}
  `;
