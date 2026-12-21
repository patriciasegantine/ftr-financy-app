import type {
  CategoryColor,
  CategoryIconName,
} from "../categories/category.types";

export interface RecentTransaction {
  id: string;
  description: string;
  amountInCents: number;
  type: "INCOME" | "EXPENSE";
  date: string;
  category: {
    title: string;
    icon: CategoryIconName;
    color: CategoryColor;
  };
}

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
  recentTransactions: RecentTransaction[];
  categories: CategorySummary[];
}
