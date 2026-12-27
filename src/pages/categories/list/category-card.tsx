import { SquarePen, Trash } from "lucide-react";
import { CategoryIcon } from "../../../components/category-icon/category-icon";
import { IconButton } from "../../../components/icon-button/icon-button";
import { Tag } from "../../../components/tag/tag";
import type { Category } from "../../../categories/category.types";

interface CategoryCardProps {
  category: Category;
  onEdit: () => void;
  onDelete: () => void;
}

export function CategoryCard({
  category,
  onEdit,
  onDelete,
}: CategoryCardProps) {
  const { title, description, icon, color, transactionCount } = category;
  const countLabel = `${transactionCount} ${transactionCount === 1 ? "transaction" : "transactions"}`;

  return (
    <article className="flex h-full flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 lg:gap-5 lg:p-6">
      <div className="flex items-start justify-between gap-3">
        <CategoryIcon icon={icon} color={color} />
        <div className="flex gap-2">
          <IconButton
            variant="danger"
            aria-label={`Delete ${title}`}
            onClick={onDelete}
          >
            <Trash />
          </IconButton>
          <IconButton aria-label={`Edit ${title}`} onClick={onEdit}>
            <SquarePen />
          </IconButton>
        </div>
      </div>

      {/* Grows, so the tags line up across a row of cards. */}
      <div className="flex-1">
        <h3 className="font-semibold text-gray-800">{title}</h3>
        <p className="mt-1 text-sm text-gray-600">{description}</p>
      </div>

      <div className="flex items-center justify-between gap-3">
        <Tag color={color}>{title}</Tag>
        <span className="text-sm whitespace-nowrap text-gray-600">
          {countLabel}
        </span>
      </div>
    </article>
  );
}
