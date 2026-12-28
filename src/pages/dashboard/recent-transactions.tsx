import { CircleArrowDown, CircleArrowUp, Plus } from "lucide-react";
import { CategoryIcon } from "../../components/category-icon/category-icon";
import { Tag } from "../../components/tag/tag";
import { formatDate } from "../../lib/format/date";
import { formatMoney } from "../../lib/format/money";
import type { Transaction } from "../../transactions/transaction.types";
import { DashboardPanel } from "./dashboard-panel";

interface RecentTransactionsProps {
  transactions: Transaction[];
  onNewTransaction: () => void;
  className?: string;
}

export function RecentTransactions({
  transactions,
  onNewTransaction,
  className,
}: RecentTransactionsProps) {
  return (
    <DashboardPanel
      title="Recent transactions"
      linkTo="/transactions"
      linkText="View all"
      className={className}
    >
      {transactions.length === 0 ? (
        <p className="border-b border-gray-200 px-6 py-8 text-center text-sm text-gray-600">
          No transactions yet
        </p>
      ) : (
        <ul>
          {transactions.map((transaction) => (
            <TransactionRow key={transaction.id} transaction={transaction} />
          ))}
        </ul>
      )}

      <button
        type="button"
        onClick={onNewTransaction}
        className="flex w-full cursor-pointer items-center justify-center gap-1 py-5 text-sm font-medium text-brand-base underline-offset-4 hover:underline"
      >
        <Plus className="size-5" />
        New transaction
      </button>
    </DashboardPanel>
  );
}

function TransactionRow({ transaction }: { transaction: Transaction }) {
  const { description, date, type, amountInCents, category } = transaction;
  const isIncome = type === "INCOME";

  return (
    <li className="flex items-center gap-3 border-b border-gray-200 px-4 py-3 sm:gap-4 sm:px-6 sm:py-4">
      <CategoryIcon icon={category.icon} color={category.color} />

      <div className="grid flex-1 grid-cols-[1fr_auto] items-center gap-x-3 gap-y-0.5 sm:grid-cols-[1fr_10rem_8rem] sm:gap-x-0">
        <p className="min-w-0 font-medium wrap-anywhere text-gray-800">
          {description}
        </p>
        <p className="flex items-center justify-end gap-2 text-sm font-semibold whitespace-nowrap text-gray-800 sm:col-start-3 sm:row-span-2 sm:row-start-1">
          {isIncome ? "+" : "-"} {formatMoney(amountInCents)}
          {isIncome ? (
            <CircleArrowUp className="size-4 text-brand-base" />
          ) : (
            <CircleArrowDown className="size-4 text-red-base" />
          )}
        </p>
        <p className="text-sm text-gray-600">{formatDate(date)}</p>
        <div className="justify-self-end sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:justify-self-center">
          <Tag color={category.color}>{category.title}</Tag>
        </div>
      </div>
    </li>
  );
}
