import { describe, expect, it } from "vitest";
import {
  formatAmount,
  fromCents,
  toCents,
  transactionFormSchema,
  type TransactionFormInput,
} from "./transaction-form-schema";

const valid: TransactionFormInput = {
  type: "EXPENSE",
  description: "Lunch",
  date: "2025-11-30",
  amount: "12.50",
  categoryId: "1",
};

function errorsFor(field: keyof TransactionFormInput, value: unknown) {
  const result = transactionFormSchema.safeParse({ ...valid, [field]: value });
  if (result.success) return [];

  return result.error.issues
    .filter((issue) => issue.path[0] === field)
    .map((issue) => issue.message);
}

describe("transaction form", () => {
  it("turns the amount into cents and trims the description", () => {
    const result = transactionFormSchema.parse({
      ...valid,
      description: "  Lunch ",
    });

    expect(result).toMatchObject({ description: "Lunch", amount: 1250 });
  });

  it.each([
    ["12", 1200],
    ["12.5", 1250],
    ["0.10", 10],
    ["1,234.56", 123456],
    [" 7.05 ", 705],
  ])("reads the amount %j as %i cents", (amount, cents) => {
    expect(transactionFormSchema.parse({ ...valid, amount }).amount).toBe(
      cents,
    );
  });

  it("asks for an amount", () => {
    expect(errorsFor("amount", "")).toEqual(["Amount is required"]);
  });

  it.each(["abc", "12.345", "-5", "1e3", "12,50", "1,23"])(
    "rejects the amount %j",
    (amount) => {
      expect(errorsFor("amount", amount)).toEqual(["Use a number like 12.50"]);
    },
  );

  it("rejects zero", () => {
    expect(errorsFor("amount", "0.00")).toEqual([
      "Amount must be more than zero",
    ]);
  });

  it("accepts £9,999,999.99 and rejects more", () => {
    expect(errorsFor("amount", "9999999.99")).toEqual([]);
    expect(errorsFor("amount", "10000000")).toEqual([
      "Use at most £9,999,999.99",
    ]);
  });

  it.each(["", "   "])("rejects the description %j", (description) => {
    expect(errorsFor("description", description)).toEqual([
      "Description is required",
    ]);
  });

  it("accepts a description of 100 characters and rejects 101", () => {
    expect(errorsFor("description", "a".repeat(100))).toEqual([]);
    expect(errorsFor("description", "a".repeat(101))).toEqual([
      "Use at most 100 characters",
    ]);
  });

  it("asks for a date and a category", () => {
    expect(errorsFor("date", "")).toEqual(["Choose a date"]);
    expect(errorsFor("categoryId", "")).toEqual(["Choose a category"]);
  });
});

describe("cents", () => {
  it("converts both ways", () => {
    expect(toCents("0.29")).toBe(29);
    expect(fromCents(29)).toBe("0.29");
    expect(fromCents(123456)).toBe("1,234.56");
    expect(fromCents(500)).toBe("5.00");
  });
});

describe("formatAmount", () => {
  it.each([
    ["", ""],
    ["0", ""],
    ["1", "0.01"],
    ["125", "1.25"],
    ["0.012", "0.12"],
    ["1000000", "10,000.00"],
    ["10,000.000", "100,000.00"],
    ["£1,234.56", "1,234.56"],
  ])("formats %j as %j", (text, amount) => {
    expect(formatAmount(text)).toBe(amount);
  });
});
