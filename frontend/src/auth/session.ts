import { useApolloClient } from '@apollo/client/react'
import { clearToken, saveToken } from './auth-token'
import { clearSessionExpired } from './session-expired'
import type { User } from './current-user'

/** What the login and sign-up mutations return. */
export interface AuthPayload {
  token: string
  user: User
}

export function useSession() {
  const client = useApolloClient()

  return {
    async start(token: string, remember: boolean) {
      saveToken(token, remember)
      clearSessionExpired()
      // Clears the cache and runs the "me" query again, now with the token.
      await client.resetStore()
    },

    async end() {
      // The token goes first, so the queries that run again are logged out.
      clearToken()
      await client.resetStore()
    },
  }
}
