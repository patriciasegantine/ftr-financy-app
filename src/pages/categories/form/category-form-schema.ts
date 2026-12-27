import { z } from "zod";
import {
  categoryColors,
  categoryIconNames,
} from "../../../categories/category.types";

export const categoryFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .max(50, "Use at most 50 characters"),
  description: z.string().trim().max(200, "Use at most 200 characters"),
  icon: z.enum(categoryIconNames, "Choose an icon"),
  color: z.enum(categoryColors, "Choose a color"),
});

export type CategoryFormValues = z.infer<typeof categoryFormSchema>;
