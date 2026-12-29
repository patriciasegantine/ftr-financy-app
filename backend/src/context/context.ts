import type { ExpressContextFunctionArgument } from "@as-integrations/express5";
import { verifyToken } from "../lib/token/token.js";

export interface Context {
  /** Id of the logged-in user, or null for an anonymous request. */
  userId: string | null;
}

export async function createContext({
  req,
}: ExpressContextFunctionArgument): Promise<Context> {
  // Expected header: "Authorization: Bearer <token>"
  const [scheme, token] = (req.headers.authorization ?? "").split(" ");
  if (scheme !== "Bearer" || !token) return { userId: null };

  return { userId: verifyToken(token) };
}
