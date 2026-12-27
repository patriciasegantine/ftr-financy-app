import type { Transaction } from "../../transactions/transaction.types";

// Sample data, until the API provides transactions.
// Field names and values follow the API, so the screen changes little later.
export const transactionsMock: Transaction[] = [
  {
    id: "1",
    description: "Restaurant dinner",
    amountInCents: 8950,
    type: "EXPENSE",
    date: "2025-11-30T00:00:00.000Z",
    category: { title: "Food", icon: "UTENSILS", color: "BLUE" },
  },
  {
    id: "2",
    description: "Petrol station",
    amountInCents: 10000,
    type: "EXPENSE",
    date: "2025-11-29T00:00:00.000Z",
    category: { title: "Transport", icon: "CAR_FRONT", color: "PURPLE" },
  },
  {
    id: "3",
    description: "Grocery shopping",
    amountInCents: 15680,
    type: "EXPENSE",
    date: "2025-11-28T00:00:00.000Z",
    category: { title: "Groceries", icon: "SHOPPING_CART", color: "ORANGE" },
  },
  {
    id: "4",
    description: "Investment return",
    amountInCents: 34025,
    type: "INCOME",
    date: "2025-11-26T00:00:00.000Z",
    category: { title: "Investment", icon: "PIGGY_BANK", color: "GREEN" },
  },
  {
    id: "5",
    description: "Rent",
    amountInCents: 170000,
    type: "EXPENSE",
    date: "2025-11-26T00:00:00.000Z",
    category: { title: "Utilities", icon: "TOOL_CASE", color: "YELLOW" },
  },
  {
    id: "6",
    description: "Freelance work",
    amountInCents: 250000,
    type: "INCOME",
    date: "2025-11-24T00:00:00.000Z",
    category: { title: "Salary", icon: "BRIEFCASE_BUSINESS", color: "GREEN" },
  },
  {
    id: "7",
    description: "Dinner party shopping",
    amountInCents: 15000,
    type: "EXPENSE",
    date: "2025-11-22T00:00:00.000Z",
    category: { title: "Groceries", icon: "SHOPPING_CART", color: "ORANGE" },
  },
  {
    id: "8",
    description: "Cinema",
    amountInCents: 8800,
    type: "EXPENSE",
    date: "2025-11-18T00:00:00.000Z",
    category: { title: "Entertainment", icon: "TICKET", color: "PINK" },
  },
  {
    id: "9",
    description: "Gym membership",
    amountInCents: 4500,
    type: "EXPENSE",
    date: "2025-11-15T00:00:00.000Z",
    category: { title: "Health", icon: "DUMBBELL", color: "RED" },
  },
  {
    id: "10",
    description: "Electricity bill",
    amountInCents: 9230,
    type: "EXPENSE",
    date: "2025-11-12T00:00:00.000Z",
    category: { title: "Utilities", icon: "TOOL_CASE", color: "YELLOW" },
  },
];

// The list above is page 1 of 3.
export const paginationMock = { page: 1, pageSize: 10, total: 27 };
