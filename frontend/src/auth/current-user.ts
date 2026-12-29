import { gql, type TypedDocumentNode } from '@apollo/client'
import { useQuery } from '@apollo/client/react'

export interface User {
  id: string
  name: string
  email: string
}

const ME: TypedDocumentNode<{ me: User | null }> = gql`
  query Me {
    me {
      id
      name
      email
    }
  }
`

/**
 * The logged-in user, or null. The API answers null when there is no token or
 * it has expired, so an error here means the server could not be reached.
 */
export function useCurrentUser() {
  const { data, loading, error, refetch } = useQuery(ME)

  return {
    user: data?.me ?? null,
    // Only the first load: later refetches keep the current screen on display.
    isLoading: loading && !data,
    error,
    refetch,
  }
}
