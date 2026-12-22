import { ChevronDown, Search } from "lucide-react";
import { Input } from "../../components/input/input";

// Layout only, for now: the filters are disabled until the API supports them.
// Type, category and period will become selects.
export function TransactionsFilters() {
  const chevron = <ChevronDown className="size-4 text-gray-400" />;

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-4 sm:p-6">
      <h2 className="sr-only">Filters</h2>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Input
          label="Search"
          placeholder="Search by description"
          icon={<Search />}
          disabled
        />
        <Input label="Type" defaultValue="All" endContent={chevron} disabled />
        <Input
          label="Category"
          defaultValue="All"
          endContent={chevron}
          disabled
        />
        <Input
          label="Period"
          defaultValue="November / 2025"
          endContent={chevron}
          disabled
        />
      </div>
    </section>
  );
}
