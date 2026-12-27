import { useId, type ComponentProps, type ReactNode } from "react";

export interface InputProps extends Omit<ComponentProps<"input">, "className"> {
  label: string;
  labelClassName?: string;
  icon?: ReactNode;
  endContent?: ReactNode;
  helper?: string;
  error?: string;
}

export function Input({
  label,
  labelClassName = "",
  icon,
  endContent,
  helper,
  error,
  id,
  // The icon color depends on :placeholder-shown, which needs a placeholder.
  placeholder = " ",
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const message = error || helper;
  // Keeps any description the caller adds, besides the helper or error.
  const describedBy =
    [message && messageId, props["aria-describedby"]]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className="group flex w-full flex-col gap-2">
      <label
        htmlFor={inputId}
        className={`text-sm font-medium ${error ? "text-danger" : "text-gray-700 group-has-[input:focus]:text-brand-base"} ${labelClassName}`}
      >
        {label}
      </label>

      <div className="relative">
        <input
          {...props}
          id={inputId}
          placeholder={placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`peer h-12 w-full rounded-lg bg-white text-base text-gray-800 inset-ring inset-ring-gray-300 caret-brand-base outline-hidden placeholder:text-gray-400 disabled:opacity-50 ${icon ? "pl-10" : "pl-3"} ${endContent ? "pr-10" : "pr-3"}`}
        />
        {icon && (
          <span
            className={`pointer-events-none absolute inset-y-0 left-3 flex items-center peer-disabled:opacity-50 [&_svg]:size-4 ${error ? "text-danger" : "text-gray-800 peer-placeholder-shown:text-gray-400 peer-focus:text-brand-base"}`}
          >
            {icon}
          </span>
        )}
        {endContent && (
          <div className="absolute inset-y-0 right-2 flex items-center">
            {endContent}
          </div>
        )}
      </div>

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
