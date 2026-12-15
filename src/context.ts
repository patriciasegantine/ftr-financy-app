import type { ExpressContextFunctionArgument } from "@as-integrations/express5";

export interface Context {
  /** Id of the logged-in user, or null for an anonymous request. */
  userId: string | null;
}

export async function createContext(
  _args: ExpressContextFunctionArgument,
): Promise<Context> {
  // TODO(auth): read the token from the request, verify its signature and expiry
  // with env.JWT_SECRET, and return the user id it carries. A missing, invalid or
  // expired token must result in userId: null, never in a trusted id.
  return { userId: null };
}
