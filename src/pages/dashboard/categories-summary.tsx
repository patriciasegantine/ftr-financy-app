import { Tag } from "../../components/tag/tag";
import { formatMoney } from "../../lib/format/money";
import type { CategorySummary } from "./dashboard.types";
import { DashboardPanel } from "./dashboard-panel";

interface CategoriesSummaryProps {
  categories: CategorySummary[];
}

export function CategoriesSummary({ categories }: CategoriesSummaryProps) {
  return (
    <DashboardPanel title="Categories" linkTo="/categories" linkText="Manage">
      {categories.length === 0 ? (
        <p className="px-6 py-8 text-center text-sm text-gray-600">
          No categories in use yet
        </p>
      ) : (
        <ul className="flex flex-col gap-5 p-4 sm:p-6">
          {categories.map(
            ({ id, title, color, transactionCount, totalInCents }) => (
              <li key={id} className="flex items-center gap-1 text-sm">
                <div className="flex-1">
                  <Tag color={color}>{title}</Tag>
                </div>
                <span className="whitespace-nowrap text-gray-600">
                  {transactionCount} {transactionCount === 1 ? "item" : "items"}
                </span>
                <span className="min-w-20 text-right font-semibold text-gray-800">
                  {formatMoney(totalInCents)}
                </span>
              </li>
            ),
          )}
        </ul>
      )}
    </DashboardPanel>
  );
}
