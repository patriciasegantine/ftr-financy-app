import { CircleArrowDown, CircleArrowUp, Plus } from "lucide-react";
import { CategoryIcon } from "../../components/category-icon/category-icon";
import { Tag } from "../../components/tag/tag";
import { formatDate } from "../../lib/format/date";
import { formatMoney } from "../../lib/format/money";
import type { RecentTransaction } from "./dashboard.types";
import { DashboardPanel } from "./dashboard-panel";

interface RecentTransactionsProps {
  transactions: RecentTransaction[];
  className?: string;
}

export function RecentTransactions({
  transactions,
  className,
}: RecentTransactionsProps) {
  return (
    <DashboardPanel
      title="Recent transactions"
      linkTo="/transactions"
      linkText="View all"
      className={className}
    >
      <ul>
        {transactions.map((transaction) => (
          <TransactionRow key={transaction.id} transaction={transaction} />
        ))}
      </ul>

      {/* Disabled until the transaction form is built. */}
      <button
        type="button"
        disabled
        className="flex w-full items-center justify-center gap-1 py-5 text-sm font-medium text-brand-base disabled:opacity-50"
      >
        <Plus className="size-5" />
        New transaction
      </button>
    </DashboardPanel>
  );
}

function TransactionRow({ transaction }: { transaction: RecentTransaction }) {
  const { description, date, type, amountInCents, category } = transaction;
  const isIncome = type === "INCOME";

  return (
    <li className="flex items-center gap-3 border-b border-gray-200 px-4 py-3 sm:gap-4 sm:px-6 sm:py-4">
      <CategoryIcon icon={category.icon} color={category.color} />

      {/*
        Phones: description and amount on the first line, date and tag below.
        Wider screens: the tag and the amount become columns of their own.
      */}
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
