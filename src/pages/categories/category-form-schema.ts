import { z } from "zod";
import { categoryColors, categoryIconNames } from "./category.types";

export const categoryFormSchema = z.object({
  // Trimmed first, so a title of only spaces is rejected, as in the API.
  title: z.string().trim().min(1, "Title is required"),
  description: z.string().trim(),
  icon: z.enum(categoryIconNames, "Choose an icon"),
  color: z.enum(categoryColors, "Choose a color"),
});

export type CategoryFormValues = z.infer<typeof categoryFormSchema>;
