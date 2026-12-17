import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import { getDatabaseStatus, getEnquiries } from "@/lib/db";

export async function GET() {
  const auth = await requireAdminSession();
  if (!auth.authorized) return auth.response;

  try {
    const enquiries = await getEnquiries();
    return NextResponse.json({
      success: true,
      dbStatus: getDatabaseStatus(),
      enquiries,
    });
  } catch (error) {
    console.error("Admin enquiries GET error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to load enquiries." },
      { status: 500 }
    );
  }
}
