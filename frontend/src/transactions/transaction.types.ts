import type {
  CategoryColor,
  CategoryIconName,
} from "../categories/category.types";

export type TransactionKind = "INCOME" | "EXPENSE";

export interface Transaction {
  id: string;
  description: string;
  amountInCents: number;
  type: TransactionKind;
  date: string;
  category: {
    id: string;
    title: string;
    icon: CategoryIconName;
    color: CategoryColor;
  };
}

export interface TransactionInput {
  description: string;
  amountInCents: number;
  type: TransactionKind;
  date: string;
  categoryId: string;
}

/** Every field is optional, and the ones sent must all match. */
export interface TransactionFilter {
  search?: string;
  type?: TransactionKind;
  categoryId?: string;
  month?: string;
}
