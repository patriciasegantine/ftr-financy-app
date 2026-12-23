import type { Category } from "./category.types";

// Sample data, until the API provides categories.
export const categoriesMock: Category[] = [
  {
    id: "1",
    title: "Food",
    description: "Restaurants, delivery and meals",
    icon: "UTENSILS",
    color: "BLUE",
    transactionCount: 12,
  },
  {
    id: "2",
    title: "Entertainment",
    description: "Cinema, games and leisure",
    icon: "TICKET",
    color: "PINK",
    transactionCount: 2,
  },
  {
    id: "3",
    title: "Investment",
    description: "Investments and financial returns",
    icon: "PIGGY_BANK",
    color: "GREEN",
    transactionCount: 1,
  },
  {
    id: "4",
    title: "Groceries",
    description: "Supermarket shopping and household essentials",
    icon: "SHOPPING_CART",
    color: "ORANGE",
    transactionCount: 3,
  },
  {
    id: "5",
    title: "Salary",
    description: "Monthly income and bonuses",
    icon: "BRIEFCASE_BUSINESS",
    color: "GREEN",
    transactionCount: 3,
  },
  {
    id: "6",
    title: "Health",
    description: "Medicines, appointments and tests",
    icon: "HEART_PULSE",
    color: "RED",
    transactionCount: 0,
  },
  {
    id: "7",
    title: "Transport",
    description: "Petrol, public transport and travel",
    icon: "CAR_FRONT",
    color: "PURPLE",
    transactionCount: 8,
  },
  {
    id: "8",
    title: "Utilities",
    description: "Energy, water, internet and phone",
    icon: "TOOL_CASE",
    color: "YELLOW",
    transactionCount: 7,
  },
];
