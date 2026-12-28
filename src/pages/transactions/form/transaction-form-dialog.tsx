import { FormDialog } from "../../../components/form-dialog/form-dialog";
import type { Transaction } from "../../../transactions/transaction.types";
import { TransactionForm } from "./transaction-form";
import type { TransactionFormValues } from "./transaction-form-schema";

interface TransactionFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  transaction?: Transaction;
  onSave: (values: TransactionFormValues) => void | Promise<void>;
}

export function TransactionFormDialog({
  open,
  onOpenChange,
  transaction,
  onSave,
}: TransactionFormDialogProps) {
  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title={transaction ? "Edit transaction" : "New transaction"}
      description="Record your expense or income"
      discardDescription="The changes you made to this transaction will be lost."
    >
      {(onDirtyChange) => (
        <TransactionForm
          transaction={transaction}
          onSave={onSave}
          onDirtyChange={onDirtyChange}
        />
      )}
    </FormDialog>
  );
}
