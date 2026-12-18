import { CombinedGraphQLErrors } from '@apollo/client'

/** Whether the API answered with this error code, and this message if one is given. */
export function isApiError(error: unknown, code: string, message?: string) {
  return (
    CombinedGraphQLErrors.is(error) &&
    error.errors.some(
      (item) =>
        item.extensions?.code === code &&
        (message === undefined || item.message === message),
    )
  )
}

export const GENERIC_ERROR = 'Something went wrong. Please try again.'
