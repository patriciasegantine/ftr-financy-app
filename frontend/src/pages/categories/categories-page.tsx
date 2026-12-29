import { Plus } from "lucide-react";
import { useState } from "react";
import { LoadError } from "../../components/load-error/load-error";
import { PageHeader } from "../../components/page-header/page-header";
import { Spinner } from "../../components/spinner/spinner";
import { CategoriesList } from "./list/categories-list";
import { CategoriesSummary } from "./summary/categories-summary";
import { CategoryFormDialog } from "./form/category-form-dialog";
import type { CategoryFormValues } from "./form/category-form-schema";
import type { Category } from "../../categories/category.types";
import { DeleteCategoryDialog } from "./delete-category-dialog";
import { useCategories } from "../../categories/use-categories";

export function CategoriesPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  // Kept after closing, so the title does not change during the closing animation.
  const [editing, setEditing] = useState<Category>();

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState<Category>();

  const {
    categories,
    loading,
    refetch,
    createCategory,
    updateCategory,
    deleteCategory,
  } = useCategories();

  function openDelete(category: Category) {
    setDeleting(category);
    setIsDeleteOpen(true);
  }

  async function confirmDelete(category: Category) {
    await deleteCategory(category.id);
    setIsDeleteOpen(false);
  }

  function openForm(category?: Category) {
    setEditing(category);
    setIsFormOpen(true);
  }

  async function saveCategory(values: CategoryFormValues) {
    if (editing) {
      await updateCategory(editing.id, values);
    } else {
      await createCategory(values);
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
      {!categories && loading ? (
        <div className="flex justify-center py-16 lg:mt-6">
          <Spinner label="Loading categories" />
        </div>
      ) : !categories ? (
        <div className="lg:mt-6">
          <LoadError
            title="We couldn't load your categories"
            onRetry={() => refetch()}
          />
        </div>
      ) : (
        <>
          <CategoriesSummary categories={categories} />
          <CategoriesList
            categories={categories}
            onEdit={openForm}
            onDelete={openDelete}
          />
        </>
      )}

      <CategoryFormDialog
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        category={editing}
        onSave={saveCategory}
      />

      <DeleteCategoryDialog
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        category={deleting}
        onConfirm={confirmDelete}
      />
    </>
  );
}
