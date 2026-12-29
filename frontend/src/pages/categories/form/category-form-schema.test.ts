import { describe, expect, it } from "vitest";
import {
  categoryFormSchema,
  type CategoryFormValues,
} from "./category-form-schema";

const valid: CategoryFormValues = {
  title: "Food",
  description: "",
  icon: "UTENSILS",
  color: "BLUE",
};

/** The messages for one field, or an empty list when it is valid. */
function errorsFor(field: keyof CategoryFormValues, value: unknown) {
  const result = categoryFormSchema.safeParse({ ...valid, [field]: value });
  if (result.success) return [];

  return result.error.issues
    .filter((issue) => issue.path[0] === field)
    .map((issue) => issue.message);
}

describe("category form", () => {
  it("accepts valid data without a description", () => {
    expect(categoryFormSchema.safeParse(valid).success).toBe(true);
  });

  it.each(["", "   "])("rejects the title %j", (title) => {
    expect(errorsFor("title", title)).toEqual(["Title is required"]);
  });

  it("trims the title and the description", () => {
    const result = categoryFormSchema.parse({
      ...valid,
      title: "  Food ",
      description: " Meals out ",
    });

    expect(result).toMatchObject({ title: "Food", description: "Meals out" });
  });

  it("accepts a title of 50 characters and rejects 51", () => {
    expect(errorsFor("title", "a".repeat(50))).toEqual([]);
    expect(errorsFor("title", "a".repeat(51))).toEqual([
      "Use at most 50 characters",
    ]);
  });

  it("accepts a description of 200 characters and rejects 201", () => {
    expect(errorsFor("description", "a".repeat(200))).toEqual([]);
    expect(errorsFor("description", "a".repeat(201))).toEqual([
      "Use at most 200 characters",
    ]);
  });

  it("rejects an icon the API does not know", () => {
    expect(errorsFor("icon", "ROCKET")).toEqual(["Choose an icon"]);
  });

  it("rejects a color the API does not know", () => {
    expect(errorsFor("color", "BLACK")).toEqual(["Choose a color"]);
  });
});
