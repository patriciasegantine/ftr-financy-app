import type { ComponentProps } from "react";

type PaginationButtonProps = ComponentProps<"button"> & {
  isActive?: boolean;
};

/** A page number, or the previous and next arrows. */
export function PaginationButton({
  isActive = false,
  className = "",
  type = "button",
  ...props
}: PaginationButtonProps) {
  const state = isActive
    ? "bg-brand-base text-white"
    : "bg-white text-gray-700 inset-ring inset-ring-gray-300 not-disabled:hover:bg-gray-200";

  return (
    <button
      type={type}
      // Tells screen readers which page is on display.
      aria-current={isActive ? "page" : undefined}
      className={`inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-sm not-disabled:cursor-pointer disabled:opacity-50 [&_svg]:size-4 ${state} ${className}`}
      {...props}
    />
  );
}
