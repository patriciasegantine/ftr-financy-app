import { useMutation, useQuery } from "@apollo/client/react";
import {
  ArrowUpDown,
  CircleDashed,
  LoaderCircle,
  Plus,
  RotateCw,
  Tag,
} from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/button/button";
import { CategoryIcon } from "../../components/category-icon/category-icon";
import { PageHeader } from "../../components/page-header/page-header";
import { CATEGORIES, CREATE_CATEGORY, UPDATE_CATEGORY } from "./categories-api";
import { CategoryCard } from "./category-card";
import { CategoryFormDialog } from "./category-form-dialog";
import type { CategoryFormValues } from "./category-form-schema";
import { CategoryStatCard } from "./category-stat-card";
import type { Category } from "./category.types";

export function CategoriesPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  // Kept after closing, so the title does not change during the closing animation.
  const [editing, setEditing] = useState<Category>();

  const { data, loading, refetch } = useQuery(CATEGORIES);
  const [createCategory] = useMutation(CREATE_CATEGORY, {
    refetchQueries: [CATEGORIES],
  });
  const [updateCategory] = useMutation(UPDATE_CATEGORY, {
    refetchQueries: [CATEGORIES],
  });

  function openForm(category?: Category) {
    setEditing(category);
    setIsFormOpen(true);
  }

  async function saveCategory(values: CategoryFormValues) {
    if (editing) {
      await updateCategory({ variables: { id: editing.id, input: values } });
    } else {
      await createCategory({ variables: { input: values } });
    }
    setIsFormOpen(false);
  }

  return (
    <>
      <PageHeader
        title="Categories"
        description="Organize your transactions by categories"
        action={{
          label: "New category",
          icon: <Plus />,
          onClick: () => openForm(),
        }}
      />

      {/* Only without data: a refetch after saving keeps the list on screen. */}
      {!data && loading ? (
        <CategoriesLoading />
      ) : !data ? (
        <CategoriesError onRetry={() => refetch()} />
      ) : (
        <CategoriesContent
          categories={data.categories}
          onEdit={(category) => openForm(category)}
        />
      )}

      <CategoryFormDialog
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        category={editing}
        onSave={saveCategory}
      />
    </>
  );
}

interface CategoriesContentProps {
  categories: Category[];
  onEdit: (category: Category) => void;
}

function CategoriesContent({ categories, onEdit }: CategoriesContentProps) {
  const transactionCount = categories.reduce(
    (total, category) => total + category.transactionCount,
    0,
  );
  const mostUsed = categories.reduce<Category | undefined>(
    (top, category) =>
      category.transactionCount > (top?.transactionCount ?? 0) ? category : top,
    undefined,
  );

  return (
    <>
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
        <CategoryStatCard
          icon={
            mostUsed ? (
              <CategoryIcon
                icon={mostUsed.icon}
                color={mostUsed.color}
                variant="plain"
              />
            ) : (
              <CircleDashed className="text-gray-400" />
            )
          }
          label="Most used category"
          value={
            mostUsed?.title ?? (
              <>
                <span aria-hidden>—</span>
                <span className="sr-only">None</span>
              </>
            )
          }
        />
      </div>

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
                />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

function CategoriesLoading() {
  return (
    <div className="flex justify-center py-16 lg:mt-6">
      <LoaderCircle
        aria-hidden
        className="size-8 animate-spin text-brand-base motion-reduce:animate-none"
      />
      <span className="sr-only" role="status">
        Loading categories
      </span>
    </div>
  );
}

function CategoriesError({ onRetry }: { onRetry: () => void }) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-4 rounded-xl border border-gray-200 bg-white px-6 py-12 text-center lg:mt-6"
    >
      <div>
        <p className="font-semibold text-gray-800">
          We couldn't load your categories
        </p>
        <p className="mt-1 text-sm text-gray-600">
          Check your connection and try again.
        </p>
      </div>
      <Button variant="outline" onClick={onRetry}>
        <RotateCw />
        Try again
      </Button>
    </div>
  );
}
