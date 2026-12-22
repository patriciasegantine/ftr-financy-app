import type { ReactNode } from "react";
import { CircleArrowDown, CircleArrowUp, SquarePen, Trash } from "lucide-react";
import { CategoryIcon } from "../../components/category-icon/category-icon";
import { IconButton } from "../../components/icon-button/icon-button";
import { Tag } from "../../components/tag/tag";
import { TransactionType } from "../../components/transaction-type/transaction-type";
import { formatDate } from "../../lib/format/date";
import { formatMoney } from "../../lib/format/money";
import type { Transaction } from "./transaction.types";

interface TransactionsTableProps {
  transactions: Transaction[];
  footer?: ReactNode;
}

/*
  Two views of the same data: a table on wide screens, a list on smaller ones,
  where six columns do not fit. The hidden one uses display: none, so screen
  readers do not read the transactions twice.
*/
export function TransactionsTable({
  transactions,
  footer,
}: TransactionsTableProps) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white">
      <h2 className="sr-only">Transactions</h2>

      <table className="hidden w-full lg:table">
        <thead>
          <tr className="border-b border-gray-200 text-xs font-medium tracking-wider text-gray-500 uppercase">
            <th className="px-6 py-5 text-left font-medium">Description</th>
            <th className="px-4 py-5 font-medium">Date</th>
            <th className="px-4 py-5 font-medium">Category</th>
            <th className="px-4 py-5 font-medium">Type</th>
            <th className="px-4 py-5 text-right font-medium">Amount</th>
            <th className="px-6 py-5 text-right font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => (
            <TableRow key={transaction.id} transaction={transaction} />
          ))}
        </tbody>
      </table>

      <ul className="lg:hidden">
        {transactions.map((transaction) => (
          <ListItem key={transaction.id} transaction={transaction} />
        ))}
      </ul>

      {footer}
    </section>
  );
}

interface RowProps {
  transaction: Transaction;
}

function TableRow({ transaction }: RowProps) {
  const { description, date, type, amountInCents, category } = transaction;

  return (
    <tr className="border-b border-gray-200 last:border-b-0">
      <td className="px-6 py-4">
        <div className="flex items-center gap-4">
          <CategoryIcon icon={category.icon} color={category.color} />
          <span className="font-medium text-gray-800">{description}</span>
        </div>
      </td>
      <td className="px-4 py-4 text-center text-sm whitespace-nowrap text-gray-600">
        {formatDate(date)}
      </td>
      <td className="px-4 py-4 text-center">
        <Tag color={category.color}>{category.title}</Tag>
      </td>
      <td className="px-4 py-4 text-center">
        <TransactionType type={type} />
      </td>
      <td className="px-4 py-4 text-right text-sm font-semibold whitespace-nowrap text-gray-800">
        <Amount type={type} amountInCents={amountInCents} />
      </td>
      <td className="px-6 py-4">
        <Actions description={description} />
      </td>
    </tr>
  );
}

function ListItem({ transaction }: RowProps) {
  const { description, date, type, amountInCents, category } = transaction;

  return (
    <li className="flex gap-3 border-b border-gray-200 px-4 py-3 last:border-b-0 sm:gap-4 sm:px-6 sm:py-4">
      <CategoryIcon icon={category.icon} color={category.color} />

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm font-medium wrap-anywhere text-gray-800 sm:text-base">
              {description}
            </p>
            <p className="text-xs text-gray-600 sm:text-sm">
              {formatDate(date)}
            </p>
          </div>
          {/* The arrow takes the place of the type column, which does not fit. */}
          <p className="flex items-center gap-2 text-sm font-semibold whitespace-nowrap text-gray-800">
            <Amount type={type} amountInCents={amountInCents} />
            {type === "INCOME" ? (
              <CircleArrowUp
                className="size-4 text-green-dark"
                aria-label="Income"
              />
            ) : (
              <CircleArrowDown
                className="size-4 text-red-dark"
                aria-label="Expense"
              />
            )}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3">
          <Tag color={category.color}>{category.title}</Tag>
          <Actions description={description} />
        </div>
      </div>
    </li>
  );
}

function Amount({
  type,
  amountInCents,
}: Pick<Transaction, "type" | "amountInCents">) {
  return (
    <>
      {type === "INCOME" ? "+" : "-"} {formatMoney(amountInCents)}
    </>
  );
}

function Actions({ description }: { description: string }) {
  // Disabled until the transaction form and the API are ready.
  return (
    <div className="flex justify-end gap-2">
      <IconButton
        variant="danger"
        aria-label={`Delete ${description}`}
        disabled
      >
        <Trash />
      </IconButton>
      <IconButton aria-label={`Edit ${description}`} disabled>
        <SquarePen />
      </IconButton>
    </div>
  );
}
