import { Plus } from "lucide-react";
import { PageHeader } from "../../components/page-header/page-header";

export function CategoriesPage() {
  // Disabled until the category form is built.
  const newCategory = { label: "New category", icon: <Plus />, disabled: true };

  return (
    <PageHeader
      title="Categories"
      description="Organize your transactions by categories"
      action={newCategory}
    />
  );
}
