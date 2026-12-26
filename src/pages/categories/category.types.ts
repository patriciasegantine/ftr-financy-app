/** Same names and order as the enums in the API. The form lists the options in this order. */
export const categoryColors = [
  'GREEN',
  'BLUE',
  'PURPLE',
  'PINK',
  'RED',
  'ORANGE',
  'YELLOW',
] as const

export const categoryIconNames = [
  'BRIEFCASE_BUSINESS',
  'CAR_FRONT',
  'HEART_PULSE',
  'PIGGY_BANK',
  'SHOPPING_CART',
  'TICKET',
  'TOOL_CASE',
  'UTENSILS',
  'PAW_PRINT',
  'HOUSE',
  'GIFT',
  'DUMBBELL',
  'BOOK_OPEN',
  'BAGGAGE_CLAIM',
  'MAILBOX',
  'RECEIPT_TEXT',
] as const

export type CategoryColor = (typeof categoryColors)[number]

export type CategoryIconName = (typeof categoryIconNames)[number]

export interface Category {
  id: string
  title: string
  description: string
  icon: CategoryIconName
  color: CategoryColor
  transactionCount: number
}
