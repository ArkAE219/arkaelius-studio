"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, AlertCircle, Loader2, Mail, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { BUDGET_RANGES, STUDIO_CONTACT } from "@/data/seed";
import { contactFormSchema } from "@/lib/validation";
import type { ServiceItem } from "@/types/studio";

interface ContactProps {
  services: ServiceItem[];
}

export function Contact({ services }: ContactProps) {
  const serviceOptions = [
    ...services.map((s) => s.title),
    "General Inquiry",
  ];

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [serviceRequired, setServiceRequired] = useState(
    serviceOptions[0] ?? "AI Development"
  );
  const [budgetRange, setBudgetRange] = useState<string>(BUDGET_RANGES[1]);
  const [description, setDescription] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot field

  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  useEffect(() => {
    function handlePrefill(event: Event) {
      const custom = event as CustomEvent<{
        serviceRequired?: string;
        budgetRange?: string;
      }>;
      if (custom.detail?.serviceRequired) {
        setServiceRequired(custom.detail.serviceRequired);
      }
      if (custom.detail?.budgetRange) {
        setBudgetRange(custom.detail.budgetRange);
      }
    }

    window.addEventListener("arkaelius:prefill-contact", handlePrefill);
    return () => {
      window.removeEventListener("arkaelius:prefill-contact", handlePrefill);
    };
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus(null);
    setFieldErrors({});

    const payload = {
      name,
      email,
      company,
      serviceRequired,
      budgetRange,
      description,
      website,
    };

    const clientCheck = contactFormSchema.safeParse(payload);
    if (!clientCheck.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of clientCheck.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string" && !nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setStatus({
        type: "error",
        message:
          clientCheck.error.issues[0]?.message ??
          "Please review the highlighted fields.",
      });
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(clientCheck.data),
      });

      const data = (await res.json()) as {
        success?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (res.ok && data.success) {
        setStatus({
          type: "success",
          message:
            "Thank you — your project inquiry has been received. Our team will respond shortly.",
        });
        toast.success("Inquiry sent to ArkAelius Studio");
        setName("");
        setEmail("");
        setCompany("");
        setDescription("");
        setWebsite("");
      } else {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        const message =
          data.error || "Unable to send your inquiry right now. Please try again.";
        setStatus({ type: "error", message });
        toast.error(message);
      }
    } catch {
      const message =
        "Network error while sending your message. Please try again.";
      setStatus({ type: "error", message });
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-ring";

  return (
    <section id="contact" className="py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Studio contact details */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
              Start a Project
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Tell us what you are building.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted">
              Share your goals, timeline, and service needs. We review every
              inquiry directly with our engineering and leadership team.
            </p>

            <div className="mt-10 space-y-4">
              <div className="rounded-2xl border border-border bg-surface p-5">
                <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                  Direct Email
                </p>
                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-accent"
                >
                  <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                  {STUDIO_CONTACT.email}
                </a>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-5">
                <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                  Open Source &amp; Code
                </p>
                <a
                  href={STUDIO_CONTACT.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-accent"
                >
                  GitHub — ArkAE219/arkaelius-studio
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-5">
                <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                  What Happens Next
                </p>
                <ol className="mt-2.5 space-y-1.5 text-xs leading-5 text-muted">
                  <li>1. We review your scope and technical requirements.</li>
                  <li>2. We schedule a discovery call if there is a strong fit.</li>
                  <li>3. You receive a clear milestone &amp; architecture proposal.</li>
                </ol>
              </div>
            </div>
          </div>

          {/* Right column: Contact form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-8"
            >
              {/* Honeypot field for spam protection */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-foreground"
                  >
                    Name <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Alex Morgan"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.name)}
                    className={inputClass}
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs text-destructive">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-foreground"
                  >
                    Email <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="alex@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.email)}
                    className={inputClass}
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-destructive">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-company"
                    className="mb-1.5 block text-xs font-medium text-foreground"
                  >
                    Company{" "}
                    <span className="text-muted font-normal">(Optional)</span>
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Company or startup name"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.company)}
                    className={inputClass}
                  />
                  {fieldErrors.company && (
                    <p className="mt-1.5 text-xs text-destructive">
                      {fieldErrors.company}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="mb-1.5 block text-xs font-medium text-foreground"
                  >
                    Service Required <span className="text-destructive">*</span>
                  </label>
                  <select
                    id="contact-service"
                    name="serviceRequired"
                    value={serviceRequired}
                    onChange={(e) => setServiceRequired(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.serviceRequired)}
                    className={inputClass}
                  >
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.serviceRequired && (
                    <p className="mt-1.5 text-xs text-destructive">
                      {fieldErrors.serviceRequired}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-budget"
                  className="mb-1.5 block text-xs font-medium text-foreground"
                >
                  Budget Range <span className="text-destructive">*</span>
                </label>
                <select
                  id="contact-budget"
                  name="budgetRange"
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.budgetRange)}
                  className={inputClass}
                >
                  {BUDGET_RANGES.map((range) => (
                    <option key={range} value={range}>
                      {range}
                    </option>
                  ))}
                </select>
                {fieldErrors.budgetRange && (
                  <p className="mt-1.5 text-xs text-destructive">
                    {fieldErrors.budgetRange}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-description"
                  className="mb-1.5 block text-xs font-medium text-foreground"
                >
                  Project Description <span className="text-destructive">*</span>
                </label>
                <textarea
                  id="contact-description"
                  name="description"
                  rows={5}
                  required
                  placeholder="Describe your product goals, key features, timeline, and any existing systems..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.description)}
                  className={`resize-y ${inputClass}`}
                />
                {fieldErrors.description && (
                  <p className="mt-1.5 text-xs text-destructive">
                    {fieldErrors.description}
                  </p>
                )}
              </div>

              <div className="mt-6">
                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      Sending Inquiry...
                    </>
                  ) : (
                    "Send Project Inquiry"
                  )}
                </Button>
              </div>

              {status && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border p-4 text-sm ${
                    status.type === "success"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-destructive/30 bg-destructive/10 text-destructive"
                  }`}
                >
                  {status.type === "success" ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span>{status.message}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
