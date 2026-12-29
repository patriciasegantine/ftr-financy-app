import { z } from "zod";

// Same rule as the API, for the sign-up and the profile.
export const nameSchema = z
  .string()
  .trim()
  .min(1, "Full name is required")
  .max(100, "Use at most 100 characters");
