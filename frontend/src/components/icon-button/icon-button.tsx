import type { ComponentProps } from "react";

const variants = {
  default: "text-gray-700",
  danger: "text-danger",
};

type IconButtonProps = ComponentProps<"button"> & {
  // Required: with only an icon, this is the name a screen reader announces.
  "aria-label": string;
  variant?: keyof typeof variants;
};

export function IconButton({
  variant = "default",
  className = "",
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-white inset-ring inset-ring-gray-300 not-disabled:cursor-pointer not-disabled:hover:bg-gray-200 disabled:opacity-50 [&_svg]:size-4 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
