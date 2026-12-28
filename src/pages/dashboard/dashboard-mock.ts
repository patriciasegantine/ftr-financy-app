import type { DashboardData } from "./dashboard.types";

// Sample data, until the API provides transactions and categories.
// Field names and values follow the API, so the screen changes little later.
export const dashboardMock: DashboardData = {
  balanceInCents: 1284732,
  monthIncomeInCents: 425000,
  monthExpensesInCents: 218045,
  recentTransactions: [
    {
      id: "1",
      description: "Salary payment",
      amountInCents: 425000,
      type: "INCOME",
      date: "2025-12-01T00:00:00.000Z",
      category: {
        id: "c1",
        title: "Income",
        icon: "BRIEFCASE_BUSINESS",
        color: "GREEN",
      },
    },
    {
      id: "2",
      description: "Restaurant dinner",
      amountInCents: 8950,
      type: "EXPENSE",
      date: "2025-11-30T00:00:00.000Z",
      category: { id: "c2", title: "Food", icon: "UTENSILS", color: "BLUE" },
    },
    {
      id: "3",
      description: "Petrol station",
      amountInCents: 10000,
      type: "EXPENSE",
      date: "2025-11-29T00:00:00.000Z",
      category: {
        id: "c3",
        title: "Transport",
        icon: "CAR_FRONT",
        color: "PURPLE",
      },
    },
    {
      id: "4",
      description: "Grocery shopping",
      amountInCents: 15680,
      type: "EXPENSE",
      date: "2025-11-28T00:00:00.000Z",
      category: {
        id: "c4",
        title: "Groceries",
        icon: "SHOPPING_CART",
        color: "ORANGE",
      },
    },
    {
      id: "5",
      description: "Investment return",
      amountInCents: 34025,
      type: "INCOME",
      date: "2025-11-26T00:00:00.000Z",
      category: {
        id: "c5",
        title: "Investment",
        icon: "PIGGY_BANK",
        color: "GREEN",
      },
    },
  ],
  categories: [
    {
      id: "1",
      title: "Food",
      color: "BLUE",
      transactionCount: 12,
      totalInCents: 54230,
    },
    {
      id: "2",
      title: "Transport",
      color: "PURPLE",
      transactionCount: 8,
      totalInCents: 38550,
    },
    {
      id: "3",
      title: "Groceries",
      color: "ORANGE",
      transactionCount: 3,
      totalInCents: 29875,
    },
    {
      id: "4",
      title: "Entertainment",
      color: "PINK",
      transactionCount: 2,
      totalInCents: 18620,
    },
    {
      id: "5",
      title: "Utilities",
      color: "YELLOW",
      transactionCount: 7,
      totalInCents: 24580,
    },
  ],
};
