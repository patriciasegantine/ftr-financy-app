import { FormDialog } from "../../../components/form-dialog/form-dialog";
import { CategoryForm } from "./category-form";
import type { CategoryFormValues } from "./category-form-schema";
import type { Category } from "../../../categories/category.types";

interface CategoryFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  category?: Category;
  onSave: (values: CategoryFormValues) => void | Promise<void>;
}

export function CategoryFormDialog({
  open,
  onOpenChange,
  category,
  onSave,
}: CategoryFormDialogProps) {
  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title={category ? "Edit category" : "New category"}
      description="Organize your transactions with categories"
      discardDescription="The changes you made to this category will be lost."
    >
      {(onDirtyChange) => (
        <CategoryForm
          category={category}
          onSave={onSave}
          onDirtyChange={onDirtyChange}
        />
      )}
    </FormDialog>
  );
}
