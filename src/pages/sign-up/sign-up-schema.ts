import { z } from "zod";
import { nameSchema } from "../../auth/name-schema";

// Same rules as the API, which has the final word. The form also lists them
// while the user types, so both always show the same rules.
export const passwordRules = [
  { pattern: /^.{8,}$/s, label: "At least 8 characters" },
  { pattern: /[A-Z]/, label: "One uppercase letter" },
  { pattern: /[a-z]/, label: "One lowercase letter" },
  { pattern: /[0-9]/, label: "One number" },
  { pattern: /[-#!$@£%^&*()_+|~=`{}[\]:";'<>?,./\\ ]/, label: "One symbol" },
];

// The API rejects longer passwords. Accented letters take 2 bytes each.
const MAX_PASSWORD_BYTES = 72;

export const signUpSchema = z.object({
  name: nameSchema,
  email: z
    .string()
    .min(1, "Email is required")
    .pipe(z.email("Enter a valid email, like mail@example.com")),
  password: z
    .string()
    .min(1, { error: "Password is required", abort: true })
    .refine(
      (password) =>
        passwordRules.every(({ pattern }) => pattern.test(password)),
      "Password doesn't meet all the rules",
    )
    .refine(
      (password) =>
        new TextEncoder().encode(password).length <= MAX_PASSWORD_BYTES,
      "Password is too long",
    ),
});

export type SignUpFormValues = z.infer<typeof signUpSchema>;
