import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { getAdminSession, getAuthConfigStatus } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Admin Sign In",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) {
    redirect("/admin");
  }

  const config = getAuthConfigStatus();

  return (
    <LoginForm
      authConfigured={config.configured}
      missingVars={config.missing}
    />
  );
}
