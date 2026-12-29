import { z } from "zod";

// Same rule for the login and the sign-up.
export const emailSchema = z
  .string()
  .min(1, "Email is required")
  .pipe(z.email("Enter a valid email, like mail@example.com"));
