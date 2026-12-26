import { ArrowUpDown, Plus, Tag } from "lucide-react";
import { useState } from "react";
import { CategoryIcon } from "../../components/category-icon/category-icon";
import { PageHeader } from "../../components/page-header/page-header";
import { categoriesMock } from "./categories-mock";
import { CategoryCard } from "./category-card";
import { CategoryFormDialog } from "./category-form-dialog";
import { CategoryStatCard } from "./category-stat-card";
import type { Category } from "./category.types";

export function CategoriesPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  // Kept after closing, so the title does not change during the closing animation.
  const [editing, setEditing] = useState<Category>();

  function openForm(category?: Category) {
    setEditing(category);
    setIsFormOpen(true);
  }

  // Until the categories API is connected, saving only closes the form.
  function saveCategory() {
    setIsFormOpen(false);
  }

  const newCategory = {
    label: "New category",
    icon: <Plus />,
    onClick: () => openForm(),
  };

  const categories = categoriesMock;
  const transactionCount = categories.reduce(
    (total, category) => total + category.transactionCount,
    0,
  );
  const mostUsed = categories.reduce<Category | undefined>(
    (top, category) =>
      !top || category.transactionCount > top.transactionCount ? category : top,
    undefined,
  );

  return (
    <>
      <PageHeader
        title="Categories"
        description="Organize your transactions by categories"
        action={newCategory}
      />

      <div className="grid gap-3 lg:mt-6 lg:grid-cols-3 lg:gap-6">
        <CategoryStatCard
          icon={<Tag className="text-gray-700" />}
          label="Total categories"
          value={categories.length}
        />
        <CategoryStatCard
          icon={<ArrowUpDown className="text-purple-base" />}
          label="Total transactions"
          value={transactionCount}
        />
        {mostUsed && (
          <CategoryStatCard
            icon={
              <CategoryIcon
                icon={mostUsed.icon}
                color={mostUsed.color}
                variant="plain"
              />
            }
            label="Most used category"
            value={mostUsed.title}
          />
        )}
      </div>

      <section className="mt-4 max-lg:mb-12 lg:mt-6">
        <h2 className="sr-only">All categories</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category) => (
            <li key={category.id}>
              <CategoryCard
                category={category}
                onEdit={() => openForm(category)}
              />
            </li>
          ))}
        </ul>
      </section>

      <CategoryFormDialog
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        category={editing}
        onSave={saveCategory}
      />
    </>
  );
}
