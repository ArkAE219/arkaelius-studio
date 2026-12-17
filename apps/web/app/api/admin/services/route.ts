import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import { getDatabaseStatus, getServices, updateService } from "@/lib/db";
import { serviceUpdateSchema } from "@/lib/validation";

export async function GET() {
  const auth = await requireAdminSession();
  if (!auth.authorized) return auth.response;

  try {
    const services = await getServices();
    return NextResponse.json({
      success: true,
      dbStatus: getDatabaseStatus(),
      services,
    });
  } catch (error) {
    console.error("Admin services GET error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to load services." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  const auth = await requireAdminSession();
  if (!auth.authorized) return auth.response;

  try {
    const body = await req.json();
    const parsed = serviceUpdateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.issues[0]?.message ?? "Invalid service payload.",
        },
        { status: 400 }
      );
    }

    const { id, ...patch } = parsed.data;
    const updated = await updateService(id, patch);

    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Service not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, service: updated });
  } catch (error) {
    console.error("Admin service PATCH error:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Failed to update service.",
      },
      { status: 500 }
    );
  }
}
