import type {
  CategoryColor,
  CategoryIconName,
} from "../../categories/category.types";

export interface Transaction {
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
