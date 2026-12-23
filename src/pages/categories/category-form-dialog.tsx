import { Button } from "../../components/button/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../components/dialog/dialog";
import { Input } from "../../components/input/input";

interface CategoryFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// First draft: the icon and color pickers, validation and saving come next.
export function CategoryFormDialog({
  open,
  onOpenChange,
}: CategoryFormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New category</DialogTitle>
          <DialogDescription>
            Organize your transactions with categories
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          <Input label="Title" placeholder="Ex. Food" />
          <Input
            label="Description"
            placeholder="Category description"
            helper="Optional"
          />
        </div>

        <DialogFooter>
          <Button disabled>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
