import { useState } from "react";
import { ConfirmDialog } from "../../../components/confirm-dialog/confirm-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../../../components/dialog/dialog";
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
  const [isDirty, setIsDirty] = useState(false);
  const [isDiscardOpen, setIsDiscardOpen] = useState(false);

  function handleOpenChange(next: boolean) {
    if (!next && isDirty) {
      setIsDiscardOpen(true);
      return;
    }
    onOpenChange(next);
  }

  function discardChanges() {
    setIsDiscardOpen(false);
    setIsDirty(false);
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {category ? "Edit category" : "New category"}
          </DialogTitle>
          <DialogDescription>
            Organize your transactions with categories
          </DialogDescription>
        </DialogHeader>

        <CategoryForm
          category={category}
          onSave={onSave}
          onDirtyChange={setIsDirty}
        />
      </DialogContent>

      <ConfirmDialog
        open={isDiscardOpen}
        onOpenChange={setIsDiscardOpen}
        title="Discard changes?"
        description="The changes you made to this category will be lost."
        confirmLabel="Discard"
        cancelLabel="Keep editing"
        onConfirm={discardChanges}
      />
    </Dialog>
  );
}
