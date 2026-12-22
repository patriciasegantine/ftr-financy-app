import type { ReactNode } from "react";
import type { CategoryColor } from "../../pages/categories/category.types";

// Full class names: Tailwind only finds the ones written out in the code.
const colors: Record<CategoryColor | "GRAY", string> = {
  GRAY: "bg-gray-200 text-gray-700",
  GREEN: "bg-green-light text-green-dark",
  BLUE: "bg-blue-light text-blue-dark",
  PURPLE: "bg-purple-light text-purple-dark",
  PINK: "bg-pink-light text-pink-dark",
  RED: "bg-red-light text-red-dark",
  ORANGE: "bg-orange-light text-orange-dark",
  YELLOW: "bg-yellow-light text-yellow-dark",
};

interface TagProps {
  color?: keyof typeof colors;
  children: ReactNode;
}

export function Tag({ color = "GRAY", children }: TagProps) {
  return (
    <span
      className={`inline-flex h-7 items-center rounded-full px-3 text-sm font-medium whitespace-nowrap ${colors[color]}`}
    >
      {children}
    </span>
  );
}
