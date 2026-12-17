import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import {
  getDatabaseStatus,
  getEnquiries,
  getPricingTiers,
  getProjects,
  getServices,
} from "@/lib/db";

export async function GET() {
  const auth = await requireAdminSession();
  if (!auth.authorized) return auth.response;

  try {
    const [enquiries, projects, services, pricing] = await Promise.all([
      getEnquiries(),
      getProjects(),
      getServices(),
      getPricingTiers(),
    ]);

    const dbStatus = getDatabaseStatus();

    return NextResponse.json({
      success: true,
      dbStatus,
      resendConfigured: Boolean(process.env.RESEND_API_KEY?.trim()),
      stats: {
        totalEnquiries: enquiries.length,
        newEnquiries: enquiries.filter((e) => e.status === "new").length,
        reviewingEnquiries: enquiries.filter((e) => e.status === "reviewing")
          .length,
        totalProjects: projects.length,
        totalServices: services.length,
        totalPricingTiers: pricing.length,
      },
      recentEnquiries: enquiries.slice(0, 5),
    });
  } catch (error) {
    console.error("Admin overview error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to load admin overview." },
      { status: 500 }
    );
  }
}
