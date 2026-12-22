import {
  ApolloClient,
  ApolloLink,
  HttpLink,
  InMemoryCache,
} from "@apollo/client";
import { SetContextLink } from "@apollo/client/link/context";
import { getToken } from "../auth/auth-token";

const authLink = new SetContextLink(({ headers }) => {
  const token = getToken();
  if (!token) return { headers };

  return { headers: { ...headers, Authorization: `Bearer ${token}` } };
});

const httpLink = new HttpLink({ uri: import.meta.env.VITE_BACKEND_URL });

export const apolloClient = new ApolloClient({
  link: ApolloLink.from([authLink, httpLink]),
  cache: new InMemoryCache(),
});
