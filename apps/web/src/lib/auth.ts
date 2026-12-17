import crypto from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const ADMIN_COOKIE_NAME = "arkaelius_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 hours

export interface AdminSession {
  email: string;
  role: "admin";
  iat: number;
  exp: number;
}

export interface AuthConfigStatus {
  configured: boolean;
  missing: string[];
}

export function getAuthConfigStatus(): AuthConfigStatus {
  const missing: string[] = [];

  if (!process.env.ADMIN_EMAIL?.trim()) {
    missing.push("ADMIN_EMAIL");
  }
  if (!process.env.ADMIN_PASSWORD_HASH?.trim()) {
    missing.push("ADMIN_PASSWORD_HASH");
  }
  if (!process.env.AUTH_SECRET || process.env.AUTH_SECRET.trim().length < 32) {
    missing.push("AUTH_SECRET (minimum 32 characters)");
  }

  return {
    configured: missing.length === 0,
    missing,
  };
}

/**
 * Verifies a password against a stored salted scrypt hash formatted as:
 * `scrypt:<salt>:<hexDerivedKey>`
 */
export function verifyPasswordHash(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 3 || parts[0] !== "scrypt") {
    return false;
  }

  const [, salt, hashHex] = parts;
  if (!salt || !hashHex) {
    return false;
  }

  try {
    const expected = Buffer.from(hashHex, "hex");
    if (expected.length === 0) return false;

    const derived = crypto.scryptSync(password, salt, expected.length);
    if (derived.length !== expected.length) return false;

    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

function timingSafeEqualString(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) {
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyAdminCredentials(
  email: string,
  password: string
): { valid: boolean; configured: boolean; normalizedEmail: string } {
  const config = getAuthConfigStatus();
  const normalizedInputEmail = email.trim().toLowerCase();

  if (!config.configured) {
    return {
      valid: false,
      configured: false,
      normalizedEmail: normalizedInputEmail,
    };
  }

  const configuredEmail = process.env.ADMIN_EMAIL!.trim().toLowerCase();
  const configuredHash = process.env.ADMIN_PASSWORD_HASH!.trim();

  const emailMatches = timingSafeEqualString(normalizedInputEmail, configuredEmail);
  const passwordMatches = verifyPasswordHash(password, configuredHash);

  return {
    valid: emailMatches && passwordMatches,
    configured: true,
    normalizedEmail: configuredEmail,
  };
}

function signPayload(payloadB64: string, secret: string): string {
  return crypto
    .createHmac("sha256", secret)
    .update(payloadB64)
    .digest("base64url");
}

export function createSessionToken(email: string): string {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.trim().length < 32) {
    throw new Error("AUTH_SECRET is not configured.");
  }

  const now = Math.floor(Date.now() / 1000);
  const payload: AdminSession = {
    email,
    role: "admin",
    iat: now,
    exp: now + SESSION_TTL_SECONDS,
  };

  const payloadB64 = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const signature = signPayload(payloadB64, secret);
  return `${payloadB64}.${signature}`;
}

export function verifySessionToken(token: string): AdminSession | null {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.trim().length < 32) {
    return null;
  }

  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [payloadB64, providedSig] = parts;
  if (!payloadB64 || !providedSig) return null;

  const expectedSig = signPayload(payloadB64, secret);
  if (!timingSafeEqualString(providedSig, expectedSig)) {
    return null;
  }

  try {
    const decoded = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as AdminSession;

    if (
      !decoded ||
      decoded.role !== "admin" ||
      typeof decoded.email !== "string" ||
      typeof decoded.exp !== "number"
    ) {
      return null;
    }

    const now = Math.floor(Date.now() / 1000);
    if (decoded.exp <= now) {
      return null;
    }

    return decoded;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export async function requireAdminSession(): Promise<
  | { authorized: true; session: AdminSession }
  | { authorized: false; response: NextResponse }
> {
  const session = await getAdminSession();
  if (!session) {
    return {
      authorized: false,
      response: NextResponse.json(
        { success: false, error: "Unauthorized. Please sign in." },
        { status: 401 }
      ),
    };
  }

  return { authorized: true, session };
}

export function getSessionCookieOptions(maxAge = SESSION_TTL_SECONDS) {
  return {
    name: ADMIN_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  };
}
