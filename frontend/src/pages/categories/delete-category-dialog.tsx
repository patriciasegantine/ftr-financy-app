import { Button } from "../../components/button/button";
import { ConfirmDialog } from "../../components/confirm-dialog/confirm-dialog";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../components/dialog/dialog";
import { GENERIC_ERROR, isApiError } from "../../lib/api-error";
import { CATEGORY_IN_USE } from "../../categories/categories-api";
import type { Category } from "../../categories/category.types";

interface DeleteCategoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  category?: Category;
  onConfirm: (category: Category) => Promise<void>;
}

export function DeleteCategoryDialog({
  open,
  onOpenChange,
  category,
  onConfirm,
}: DeleteCategoryDialogProps) {
  if (!category) return null;

  if (category.transactionCount > 0) {
    const count = category.transactionCount;

    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Category in use</DialogTitle>
            <DialogDescription>
              “{category.title}” has {count}{" "}
              {count === 1 ? "transaction" : "transactions"}. Delete them or
              move them to another category first.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button>Got it</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Delete category?"
      description={`“${category.title}” will be deleted. This can't be undone.`}
      confirmLabel="Delete"
      onConfirm={() => onConfirm(category)}
      getErrorMessage={(error) =>
        isApiError(error, CATEGORY_IN_USE)
          ? "This category now has transactions, so it can't be deleted."
          : GENERIC_ERROR
      }
    />
  );
}
