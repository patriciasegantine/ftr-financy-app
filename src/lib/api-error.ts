import { CombinedGraphQLErrors } from '@apollo/client'

export function isApiError(error: unknown, code: string) {
  return (
    CombinedGraphQLErrors.is(error) &&
    error.errors.some((item) => item.extensions?.code === code)
  )
}

export const GENERIC_ERROR = 'Something went wrong. Please try again.'
