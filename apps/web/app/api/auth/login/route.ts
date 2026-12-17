import { NextResponse } from "next/server";
import {
  createSessionToken,
  getAuthConfigStatus,
  getSessionCookieOptions,
  verifyAdminCredentials,
} from "@/lib/auth";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { loginSchema } from "@/lib/validation";

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const limit = checkRateLimit("admin-login", ip, 8, 15 * 60 * 1000);

    if (!limit.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: `Too many login attempts. Try again in ${limit.retryAfterSeconds} seconds.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(limit.retryAfterSeconds) },
        }
      );
    }

    const authConfig = getAuthConfigStatus();
    if (!authConfig.configured) {
      return NextResponse.json(
        {
          success: false,
          error: `Admin authentication is not configured. Missing environment variables: ${authConfig.missing.join(", ")}`,
        },
        { status: 503 }
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { success: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.issues[0]?.message ?? "Invalid login credentials.",
        },
        { status: 400 }
      );
    }

    const result = verifyAdminCredentials(
      parsed.data.email,
      parsed.data.password
    );

    if (!result.configured) {
      return NextResponse.json(
        {
          success: false,
          error: "Admin authentication is not configured.",
        },
        { status: 503 }
      );
    }

    if (!result.valid) {
      return NextResponse.json(
        { success: false, error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const token = createSessionToken(result.normalizedEmail);
    const response = NextResponse.json({
      success: true,
      email: result.normalizedEmail,
    });

    response.cookies.set({
      ...getSessionCookieOptions(),
      value: token,
    });

    return response;
  } catch (error) {
    console.error("Admin login error:", error);
    return NextResponse.json(
      { success: false, error: "Authentication failed." },
      { status: 500 }
    );
  }
}
