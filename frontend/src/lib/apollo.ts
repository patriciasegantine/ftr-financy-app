import {
  ApolloClient,
  ApolloLink,
  HttpLink,
  InMemoryCache,
} from "@apollo/client";
import { SetContextLink } from "@apollo/client/link/context";
import { ErrorLink } from "@apollo/client/link/error";
import { clearToken, getToken } from "../auth/auth-token";
import { markSessionExpired } from "../auth/session-expired";
import { isApiError } from "./api-error";

const sessionExpiredLink = new ErrorLink(({ error, operation }) => {
  // A wrong password also comes back as UNAUTHENTICATED.
  if (operation.operationName === "Login") return;
  // Without a token there is no session to end, which also runs this only once
  // when several queries fail together.
  if (!getToken() || !isApiError(error, "UNAUTHENTICATED")) return;

  clearToken();
  markSessionExpired();
  apolloClient.resetStore().catch(console.error);
});

const authLink = new SetContextLink(({ headers }) => {
  const token = getToken();
  if (!token) return { headers };

  return { headers: { ...headers, Authorization: `Bearer ${token}` } };
});

const httpLink = new HttpLink({ uri: import.meta.env.VITE_BACKEND_URL });

export const apolloClient = new ApolloClient({
  link: ApolloLink.from([sessionExpiredLink, authLink, httpLink]),
  cache: new InMemoryCache(),
});
