import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import { useId, type Ref } from "react";

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  label: string;
  options: SelectOption[];
  value?: string;
  onValueChange: (value: string) => void;
  onBlur?: () => void;
  ref?: Ref<HTMLButtonElement>;
  name?: string;
  placeholder?: string;
  helper?: string;
  error?: string;
  disabled?: boolean;
}

export function Select({
  label,
  options,
  value,
  onValueChange,
  onBlur,
  ref,
  name,
  placeholder = "Select",
  helper,
  error,
  disabled,
}: SelectProps) {
  const id = useId();
  const labelId = `${id}-label`;
  const messageId = `${id}-message`;
  const message = error || helper;

  return (
    <div className="group flex w-full flex-col gap-2">
      <label
        id={labelId}
        htmlFor={id}
        className={`text-sm font-medium ${error ? "text-danger" : "text-gray-700 group-has-[button:focus]:text-brand-base"}`}
      >
        {label}
      </label>

      <SelectPrimitive.Root
        value={value || undefined}
        onValueChange={onValueChange}
        name={name}
        disabled={disabled}
      >
        <SelectPrimitive.Trigger
          id={id}
          ref={ref}
          onBlur={onBlur}
          aria-labelledby={labelId}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className="group/trigger flex h-12 w-full items-center justify-between gap-2 rounded-lg bg-white px-3 text-left text-base text-gray-800 inset-ring inset-ring-gray-300 outline-hidden not-disabled:cursor-pointer disabled:opacity-50 data-placeholder:text-gray-400"
        >
          <span className="truncate">
            <SelectPrimitive.Value placeholder={placeholder} />
          </span>
          <SelectPrimitive.Icon asChild>
            <ChevronDown
              aria-hidden
              className="size-4 shrink-0 text-gray-400 group-data-[state=open]/trigger:rotate-180 motion-safe:transition-transform"
            />
          </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>

        <SelectPrimitive.Portal>
          <SelectPrimitive.Content
            position="popper"
            sideOffset={4}
            // Above the dialog, which is z-20.
            className="z-30 max-h-(--radix-select-content-available-height) w-(--radix-select-trigger-width) overflow-hidden rounded-lg bg-white shadow-lg inset-ring inset-ring-gray-200"
          >
            <SelectPrimitive.Viewport className="p-1">
              {options.map((option) => (
                <SelectPrimitive.Item
                  key={option.value}
                  value={option.value}
                  className="flex cursor-pointer items-center justify-between gap-2 rounded-md px-3 py-2 text-base text-gray-700 outline-hidden select-none data-highlighted:bg-gray-100 data-[state=checked]:font-medium data-[state=checked]:text-gray-800"
                >
                  <SelectPrimitive.ItemText>
                    {option.label}
                  </SelectPrimitive.ItemText>
                  <SelectPrimitive.ItemIndicator>
                    <Check aria-hidden className="size-4 text-green-base" />
                  </SelectPrimitive.ItemIndicator>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.Viewport>
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>

      {message && (
        <p
          id={messageId}
          className={`text-xs ${error ? "text-red-base" : "text-gray-500"}`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
