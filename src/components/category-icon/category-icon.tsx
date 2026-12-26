import { categoryIcons } from "./category-icons";
import type {
  CategoryColor,
  CategoryIconName,
} from "../../pages/categories/category.types";

const colors: Record<CategoryColor, { background: string; text: string }> = {
  GREEN: { background: "bg-green-light", text: "text-green-base" },
  BLUE: { background: "bg-blue-light", text: "text-blue-base" },
  PURPLE: { background: "bg-purple-light", text: "text-purple-base" },
  PINK: { background: "bg-pink-light", text: "text-pink-base" },
  RED: { background: "bg-red-light", text: "text-red-base" },
  ORANGE: { background: "bg-orange-light", text: "text-orange-base" },
  YELLOW: { background: "bg-yellow-light", text: "text-yellow-base" },
};

interface CategoryIconProps {
  icon: CategoryIconName;
  color: CategoryColor;
  /** "plain" draws only the icon, sized by the parent. */
  variant?: "tile" | "plain";
}

/** Decorative: always shown beside the text that names the item. */
export function CategoryIcon({
  icon,
  color,
  variant = "tile",
}: CategoryIconProps) {
  const Icon = categoryIcons[icon];
  const { background, text } = colors[color];

  if (variant === "plain") {
    return <Icon aria-hidden className={text} />;
  }

  return (
    <span
      aria-hidden
      className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${background} ${text}`}
    >
      <Icon className="size-4" />
    </span>
  );
}
