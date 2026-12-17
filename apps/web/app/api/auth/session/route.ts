import { NextResponse } from "next/server";
import { getAdminSession, getAuthConfigStatus } from "@/lib/auth";

export async function GET() {
  const session = await getAdminSession();
  const config = getAuthConfigStatus();

  return NextResponse.json({
    authenticated: Boolean(session),
    email: session?.email ?? null,
    configured: config.configured,
  });
}
