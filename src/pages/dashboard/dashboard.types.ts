import type { CategoryColor } from "../../categories/category.types";
import type { Transaction } from "../../transactions/transaction.types";

export interface TransactionSummary {
  balanceInCents: number;
  monthIncomeInCents: number;
  monthExpensesInCents: number;
}

export interface CategorySummary {
  id: string;
  title: string;
  color: CategoryColor;
  transactionCount: number;
  totalInCents: number;
}

export interface DashboardData {
  transactionSummary: TransactionSummary;
  transactions: { items: Transaction[] };
  categorySummaries: CategorySummary[];
}
