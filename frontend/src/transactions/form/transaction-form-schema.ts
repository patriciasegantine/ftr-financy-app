import { z } from "zod";

const MAX_AMOUNT_IN_CENTS = 999_999_999;
// Commas only as thousands separators, so "12,50" is not read as 1250.
const AMOUNT = /^(\d+|\d{1,3}(,\d{3})+)(\.\d{1,2})?$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;

// Parsed from the text, without floating point: 0.1 + 0.2 is not 0.3 in JavaScript.
export function toCents(amount: string) {
  const [pounds, pence = ""] = amount.split(".");
  return Number(pounds) * 100 + Number(pence.padEnd(2, "0"));
}

const poundsFormat = new Intl.NumberFormat("en-GB");

export function fromCents(amountInCents: number) {
  const pence = String(amountInCents % 100).padStart(2, "0");
  return `${poundsFormat.format(Math.floor(amountInCents / 100))}.${pence}`;
}

// Digits fill the amount from the pence, so there is no decimal key to get wrong.
export function formatAmount(text: string) {
  const amountInCents = Number(text.replace(/\D/g, ""));
  return amountInCents ? fromCents(amountInCents) : "";
}

export const transactionFormSchema = z.object({
  type: z.enum(["EXPENSE", "INCOME"], "Choose a type"),
  description: z
    .string()
    .trim()
    .min(1, "Description is required")
    .max(100, "Use at most 100 characters"),
  date: z.string().regex(DAY, "Choose a date"),
  amount: z
    .string()
    .trim()
    .min(1, { error: "Amount is required", abort: true })
    .regex(AMOUNT, "Use a number like 12.50")
    .transform((amount) => toCents(amount.replaceAll(",", "")))
    .pipe(
      z
        .number()
        .min(1, "Amount must be more than zero")
        .max(MAX_AMOUNT_IN_CENTS, "Use at most £9,999,999.99"),
    ),
  categoryId: z.string().min(1, "Choose a category"),
});

export type TransactionFormInput = z.input<typeof transactionFormSchema>;
export type TransactionFormValues = z.output<typeof transactionFormSchema>;
