import { useState, type ReactNode } from "react";
import { ConfirmDialog } from "../confirm-dialog/confirm-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../dialog/dialog";

interface FormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  discardDescription: string;
  children: (onDirtyChange: (isDirty: boolean) => void) => ReactNode;
}

export function FormDialog({
  open,
  onOpenChange,
  title,
  description,
  discardDescription,
  children,
}: FormDialogProps) {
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
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        {children(setIsDirty)}
      </DialogContent>

      <ConfirmDialog
        open={isDiscardOpen}
        onOpenChange={setIsDiscardOpen}
        title="Discard changes?"
        description={discardDescription}
        confirmLabel="Discard"
        cancelLabel="Keep editing"
        onConfirm={discardChanges}
      />
    </Dialog>
  );
}
