import {
  BaggageClaim,
  BookOpen,
  BriefcaseBusiness,
  CarFront,
  Dumbbell,
  Gift,
  HeartPulse,
  House,
  Mailbox,
  PawPrint,
  PiggyBank,
  ReceiptText,
  ShoppingCart,
  Ticket,
  ToolCase,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import type {
  CategoryColor,
  CategoryIconName,
} from "../../pages/categories/category.types";

const icons: Record<CategoryIconName, LucideIcon> = {
  BRIEFCASE_BUSINESS: BriefcaseBusiness,
  CAR_FRONT: CarFront,
  HEART_PULSE: HeartPulse,
  PIGGY_BANK: PiggyBank,
  SHOPPING_CART: ShoppingCart,
  TICKET: Ticket,
  TOOL_CASE: ToolCase,
  UTENSILS: Utensils,
  PAW_PRINT: PawPrint,
  HOUSE: House,
  GIFT: Gift,
  DUMBBELL: Dumbbell,
  BOOK_OPEN: BookOpen,
  BAGGAGE_CLAIM: BaggageClaim,
  MAILBOX: Mailbox,
  RECEIPT_TEXT: ReceiptText,
};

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
  const Icon = icons[icon];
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
