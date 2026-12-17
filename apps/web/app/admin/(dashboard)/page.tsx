import { redirect } from "next/navigation";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { getAdminSession } from "@/lib/auth";
import {
  getDatabaseStatus,
  getEnquiries,
  getPricingTiers,
  getProjects,
  getServices,
} from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const [enquiries, projects, services, pricing] = await Promise.all([
    getEnquiries(),
    getProjects(),
    getServices(),
    getPricingTiers(),
  ]);

  return (
    <AdminDashboard
      adminEmail={session.email}
      dbStatus={getDatabaseStatus()}
      resendConfigured={Boolean(process.env.RESEND_API_KEY?.trim())}
      initialEnquiries={enquiries}
      initialProjects={projects}
      initialServices={services}
      initialPricing={pricing}
    />
  );
}
