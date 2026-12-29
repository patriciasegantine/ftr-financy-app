import { z } from 'zod'
import { emailSchema } from '../../auth/email-schema'

export const loginSchema = z.object({
  email: emailSchema,
  // Only checks that it is filled in. The password rules belong to sign-up.
  password: z.string().min(1, 'Password is required'),
  rememberMe: z.boolean(),
})

export type LoginFormValues = z.infer<typeof loginSchema>
