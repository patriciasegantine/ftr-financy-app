import { CategoryCard } from "./category-card";
import type { Category } from "../../../categories/category.types";

interface CategoriesListProps {
  categories: Category[];
  onEdit: (category: Category) => void;
  onDelete: (category: Category) => void;
}

export function CategoriesList({
  categories,
  onEdit,
  onDelete,
}: CategoriesListProps) {
  return (
    <section className="mt-4 max-lg:mb-12 lg:mt-6">
      <h2 className="sr-only">All categories</h2>
      {categories.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white px-6 py-12 text-center">
          <p className="font-semibold text-gray-800">No categories yet</p>
          <p className="mt-1 text-sm text-gray-600">
            Create your first category to organize your transactions.
          </p>
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category) => (
            <li key={category.id}>
              <CategoryCard
                category={category}
                onEdit={() => onEdit(category)}
                onDelete={() => onDelete(category)}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
