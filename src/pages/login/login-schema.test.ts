import { describe, expect, it } from 'vitest'
import { loginSchema, type LoginFormValues } from './login-schema'

const valid: LoginFormValues = {
  email: 'ana@example.com',
  password: 'any password',
  rememberMe: false,
}

/** The messages for one field, or an empty list when it is valid. */
function errorsFor(field: keyof LoginFormValues, value: string) {
  const result = loginSchema.safeParse({ ...valid, [field]: value })
  if (result.success) return []

  return result.error.issues
    .filter((issue) => issue.path[0] === field)
    .map((issue) => issue.message)
}

describe('login form', () => {
  it.each([true, false])('accepts valid data with "Remember me" %s', (rememberMe) => {
    expect(loginSchema.safeParse({ ...valid, rememberMe }).success).toBe(true)
  })

  it.each([
    ['', 'Email is required'],
    ['ana@', 'Enter a valid email, like mail@example.com'],
  ])('rejects the email %j', (email, message) => {
    expect(errorsFor('email', email)).toEqual([message])
  })

  it('requires a password', () => {
    expect(errorsFor('password', '')).toEqual(['Password is required'])
  })

  // The strength rules belong to sign-up: an older account may not follow them.
  it('accepts a password that would be too weak for sign-up', () => {
    expect(errorsFor('password', 'abc')).toEqual([])
  })
})
