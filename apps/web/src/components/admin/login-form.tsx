"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AlertCircle, ArrowLeft, Eye, EyeOff, Loader2, Lock } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/shared/brand-logo";

interface LoginFormProps {
  authConfigured: boolean;
  missingVars: string[];
}

export function LoginForm({ authConfigured, missingVars }: LoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json()) as { success?: boolean; error?: string };

      if (res.ok && data.success) {
        toast.success("Signed in to ArkAelius Admin");
        router.push("/admin");
        router.refresh();
      } else {
        setError(data.error || "Invalid credentials.");
      }
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="bg-architectural-grid flex min-h-screen flex-col items-center justify-center bg-background px-6 py-16">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-sm">
        <div className="flex items-center justify-between">
          <BrandLogo href="/" />
          <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-muted">
            <Lock className="h-3 w-3 text-accent" aria-hidden="true" />
            Admin
          </span>
        </div>

        <h1 className="mt-7 text-2xl font-semibold tracking-tight text-foreground">
          Studio Dashboard Sign In
        </h1>
        <p className="mt-2 text-sm text-muted">
          Authenticate with your configured administrator credentials to manage
          enquiries, portfolio projects, services, and pricing.
        </p>

        {!authConfigured && (
          <div
            role="alert"
            className="mt-6 rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs leading-5 text-amber-800 dark:text-amber-200"
          >
            <p className="font-semibold">
              Admin authentication is not configured yet
            </p>
            <p className="mt-1">
              Missing environment variables:{" "}
              <span className="font-mono">{missingVars.join(", ")}</span>
            </p>
            <p className="mt-2">
              Run{" "}
              <code className="rounded bg-background/60 px-1.5 py-0.5 font-mono">
                node apps/web/scripts/hash-password.mjs &quot;your-password&quot;
              </code>{" "}
              and add the values to{" "}
              <code className="rounded bg-background/60 px-1.5 py-0.5 font-mono">
                apps/web/.env.local
              </code>
              .
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block text-xs font-medium text-foreground"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="admin@arkaelius.studio"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-input bg-surface px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-ring"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-xs font-medium text-foreground"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-input bg-surface px-4 py-3 pr-11 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-ring"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded p-1 text-muted hover:text-foreground"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>{error}</span>
            </div>
          )}

          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={loading || !authConfigured}
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Signing In...
              </>
            ) : (
              "Sign In"
            )}
          </Button>
        </form>

        <div className="mt-6 border-t border-border pt-5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Return to ArkAelius Studio
          </Link>
        </div>
      </div>
    </main>
  );
}
