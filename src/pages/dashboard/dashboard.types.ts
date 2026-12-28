import type { CategoryColor } from "../../categories/category.types";
import type { Transaction } from "../../transactions/transaction.types";

export interface CategorySummary {
  id: string;
  title: string;
  color: CategoryColor;
  transactionCount: number;
  totalInCents: number;
}

export interface DashboardData {
  balanceInCents: number;
  monthIncomeInCents: number;
  monthExpensesInCents: number;
  recentTransactions: Transaction[];
  categories: CategorySummary[];
}
