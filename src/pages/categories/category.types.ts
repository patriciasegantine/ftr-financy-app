/** Same names as the enums in the API. */
export type CategoryColor =
  | 'GREEN'
  | 'BLUE'
  | 'PURPLE'
  | 'PINK'
  | 'RED'
  | 'ORANGE'
  | 'YELLOW'

export type CategoryIconName =
  | 'BRIEFCASE_BUSINESS'
  | 'CAR_FRONT'
  | 'HEART_PULSE'
  | 'PIGGY_BANK'
  | 'SHOPPING_CART'
  | 'TICKET'
  | 'TOOL_CASE'
  | 'UTENSILS'
  | 'PAW_PRINT'
  | 'HOUSE'
  | 'GIFT'
  | 'DUMBBELL'
  | 'BOOK_OPEN'
  | 'BAGGAGE_CLAIM'
  | 'MAILBOX'
  | 'RECEIPT_TEXT'

export interface Category {
  id: string
  title: string
  description: string
  icon: CategoryIconName
  color: CategoryColor
  transactionCount: number
}
