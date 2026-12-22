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

const colors: Record<CategoryColor, string> = {
  GREEN: "bg-green-light text-green-base",
  BLUE: "bg-blue-light text-blue-base",
  PURPLE: "bg-purple-light text-purple-base",
  PINK: "bg-pink-light text-pink-base",
  RED: "bg-red-light text-red-base",
  ORANGE: "bg-orange-light text-orange-base",
  YELLOW: "bg-yellow-light text-yellow-base",
};

interface CategoryIconProps {
  icon: CategoryIconName;
  color: CategoryColor;
}

/** Decorative: always shown beside the text that names the item. */
export function CategoryIcon({ icon, color }: CategoryIconProps) {
  const Icon = icons[icon];

  return (
    <span
      aria-hidden
      className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${colors[color]}`}
    >
      <Icon className="size-4" />
    </span>
  );
}
