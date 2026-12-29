import { useRef, useState, type ReactNode, type RefObject } from "react";
import { GENERIC_ERROR } from "../../lib/api-error";
import { Button } from "../button/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../dialog/dialog";
import { FormError } from "../form-error/form-error";

interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  /** If it throws, the dialog stays open and shows the error. */
  onConfirm: () => void | Promise<void>;
  getErrorMessage?: (error: unknown) => string;
}

export function ConfirmDialog({
  open,
  onOpenChange,
  cancelLabel = "Cancel",
  ...contentProps
}: ConfirmDialogProps) {
  // The safe choice gets the focus, so pressing Enter by habit does not confirm.
  const cancelRef = useRef<HTMLButtonElement>(null);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          cancelRef.current?.focus();
        }}
      >
        <ConfirmContent
          {...contentProps}
          cancelLabel={cancelLabel}
          cancelRef={cancelRef}
        />
      </DialogContent>
    </Dialog>
  );
}

type ConfirmContentProps = Omit<ConfirmDialogProps, "open" | "onOpenChange"> & {
  cancelLabel: string;
  cancelRef: RefObject<HTMLButtonElement | null>;
};

// Inside the content, which unmounts on close: every opening starts without an error.
function ConfirmContent({
  title,
  description,
  confirmLabel,
  cancelLabel,
  onConfirm,
  getErrorMessage = () => GENERIC_ERROR,
  cancelRef,
}: ConfirmContentProps) {
  const [isConfirming, setIsConfirming] = useState(false);
  const [error, setError] = useState<string>();

  async function handleConfirm() {
    setIsConfirming(true);
    setError(undefined);
    try {
      await onConfirm();
    } catch (error) {
      setError(getErrorMessage(error));
      setIsConfirming(false);
    }
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <FormError message={error} />
        <Button
          variant="danger"
          onClick={handleConfirm}
          disabled={isConfirming}
        >
          {confirmLabel}
        </Button>
        <DialogClose asChild>
          <Button variant="outline" ref={cancelRef}>
            {cancelLabel}
          </Button>
        </DialogClose>
      </DialogFooter>
    </>
  );
}
