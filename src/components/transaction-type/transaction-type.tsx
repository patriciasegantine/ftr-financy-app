import { CircleArrowDown, CircleArrowUp } from "lucide-react";

const types = {
  INCOME: { label: "Income", Icon: CircleArrowUp, color: "text-green-dark" },
  EXPENSE: { label: "Expense", Icon: CircleArrowDown, color: "text-red-dark" },
};

interface TransactionTypeProps {
  /** Same names as the enum in the API. */
  type: keyof typeof types;
}

export function TransactionType({ type }: TransactionTypeProps) {
  const { label, Icon, color } = types[type];

  return (
    <span
      className={`inline-flex items-center gap-2 text-sm font-medium ${color}`}
    >
      <Icon className="size-4" />
      {label}
    </span>
  );
}
