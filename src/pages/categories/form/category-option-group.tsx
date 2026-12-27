import type { ReactNode } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

interface CategoryOptionGroupProps<T extends string> {
  legend: string;
  options: readonly T[];
  getLabel: (option: T) => string;
  renderOption: (option: T) => ReactNode;
  field: UseFormRegisterReturn;
  error?: string;
  gridClassName: string;
  optionClassName: string;
}

/**
 * Native radio buttons with a custom look: the browser handles the arrow keys,
 * the single choice and what a screen reader announces.
 */
export function CategoryOptionGroup<T extends string>({
  legend,
  options,
  getLabel,
  renderOption,
  field,
  error,
  gridClassName,
  optionClassName,
}: CategoryOptionGroupProps<T>) {
  return (
    <fieldset className="@container">
      <legend
        className={`mb-2 text-sm font-medium ${error ? "text-danger" : "text-gray-700"}`}
      >
        {legend}
      </legend>

      <div className={`grid gap-2 ${gridClassName}`}>
        {options.map((option) => (
          <label
            key={option}
            className={`flex cursor-pointer items-center justify-center rounded-lg bg-white inset-ring inset-ring-gray-300 hover:bg-gray-100 has-checked:bg-gray-100 has-checked:inset-ring-2 has-checked:inset-ring-brand-base has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-base ${optionClassName}`}
          >
            <input
              type="radio"
              value={option}
              aria-label={getLabel(option)}
              className="sr-only"
              {...field}
            />
            {renderOption(option)}
          </label>
        ))}
      </div>

      {error && <p className="mt-2 text-xs text-danger">{error}</p>}
    </fieldset>
  );
}
