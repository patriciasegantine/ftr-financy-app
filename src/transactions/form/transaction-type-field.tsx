import { CircleArrowDown, CircleArrowUp } from "lucide-react";
import type { UseFormRegisterReturn } from "react-hook-form";

const options = [
  {
    value: "EXPENSE",
    label: "Expense",
    Icon: CircleArrowDown,
    checked:
      "has-checked:inset-ring-red-base [&:has(:checked)_svg]:text-red-base",
  },
  {
    value: "INCOME",
    label: "Income",
    Icon: CircleArrowUp,
    checked:
      "has-checked:inset-ring-green-base [&:has(:checked)_svg]:text-green-base",
  },
];

interface TransactionTypeFieldProps {
  field: UseFormRegisterReturn;
}

export function TransactionTypeField({ field }: TransactionTypeFieldProps) {
  return (
    <fieldset className="grid grid-cols-2 gap-2 rounded-xl border border-gray-200 p-2">
      <legend className="sr-only">Type</legend>
      {options.map(({ value, label, Icon, checked }) => (
        <label
          key={value}
          className={`flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg text-gray-600 hover:bg-gray-100 has-checked:bg-gray-100 has-checked:font-medium has-checked:text-gray-800 has-checked:inset-ring has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-base ${checked}`}
        >
          <input type="radio" value={value} className="sr-only" {...field} />
          <Icon aria-hidden className="size-4 text-gray-500" />
          {label}
        </label>
      ))}
    </fieldset>
  );
}
