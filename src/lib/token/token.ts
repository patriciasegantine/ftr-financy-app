import jwt from "jsonwebtoken";
import { env } from "../../env.js";

const TOKEN_EXPIRES_IN = "1d";

export function createToken(userId: string): string {
  return jwt.sign({}, env.JWT_SECRET, {
    subject: userId,
    expiresIn: TOKEN_EXPIRES_IN,
  });
}

export function verifyToken(token: string): string | null {
  try {
    const payload = jwt.verify(token, env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
    return typeof payload === "string" ? null : (payload.sub ?? null);
  } catch {
    return null;
  }
}
