import jwt, { SignOptions } from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "change_this_secret";

/**
 * Token expiry (env safe + typed)
 */
const JWT_EXPIRES: SignOptions["expiresIn"] =
  (process.env.JWT_EXPIRES ?? "7d") as SignOptions["expiresIn"];

/**
 * JWT Payload Type
 */
export interface JwtPayload {
  id: string;
  role: string;
  iat?: number;
  exp?: number;
}

/**
 * SIGN TOKEN (Login time)
 */
export function signToken(payload: { id: string; role: string }) {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRES,
  });
}

/**
 * VERIFY TOKEN (Protected routes)
 */
export function verifyToken(token: string): JwtPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JwtPayload;
  } catch {
    return null;
  }
}