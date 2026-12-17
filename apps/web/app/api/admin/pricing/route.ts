import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import { getDatabaseStatus, getPricingTiers, updatePricingTier } from "@/lib/db";
import { pricingUpdateSchema } from "@/lib/validation";

export async function GET() {
  const auth = await requireAdminSession();
  if (!auth.authorized) return auth.response;

  try {
    const pricing = await getPricingTiers();
    return NextResponse.json({
      success: true,
      dbStatus: getDatabaseStatus(),
      pricing,
    });
  } catch (error) {
    console.error("Admin pricing GET error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to load pricing." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  const auth = await requireAdminSession();
  if (!auth.authorized) return auth.response;

  try {
    const body = await req.json();
    const parsed = pricingUpdateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.issues[0]?.message ?? "Invalid pricing payload.",
        },
        { status: 400 }
      );
    }

    const { id, ...patch } = parsed.data;
    const updated = await updatePricingTier(id, patch);

    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Pricing package not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, tier: updated });
  } catch (error) {
    console.error("Admin pricing PATCH error:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Failed to update pricing.",
      },
      { status: 500 }
    );
  }
}
