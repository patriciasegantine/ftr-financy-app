import { Plus } from "lucide-react";
import { Button } from "../../components/button/button";
import { PageHeader } from "../../components/page-header/page-header";

export function TransactionsPage() {
  return (
    <PageHeader
      title="Transactions"
      description="Manage all your financial transactions"
      action={
        // Disabled until the transaction form is built.
        <Button disabled>
          <Plus />
          New transaction
        </Button>
      }
    />
  );
}
