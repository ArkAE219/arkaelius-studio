"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Database,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  LogOut,
  Mail,
  Plus,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/shared/brand-logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import type {
  DatabaseStatus,
  EnquiryItem,
  EnquiryStatus,
  PricingTier,
  ProjectItem,
  ServiceItem,
} from "@/types/studio";

type AdminTab = "overview" | "enquiries" | "projects" | "catalog";

interface AdminDashboardProps {
  adminEmail: string;
  dbStatus: DatabaseStatus;
  resendConfigured: boolean;
  initialEnquiries: EnquiryItem[];
  initialProjects: ProjectItem[];
  initialServices: ServiceItem[];
  initialPricing: PricingTier[];
}

const STATUS_BADGE: Record<EnquiryStatus, string> = {
  new: "border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300",
  reviewing:
    "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  replied:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  archived: "border-border bg-surface text-muted",
};

export function AdminDashboard({
  adminEmail,
  dbStatus,
  resendConfigured,
  initialEnquiries,
  initialProjects,
  initialServices,
  initialPricing,
}: AdminDashboardProps) {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>("overview");

  const [enquiries, setEnquiries] = useState<EnquiryItem[]>(initialEnquiries);
  const [selectedEnquiryId, setSelectedEnquiryId] = useState<string | null>(
    initialEnquiries[0]?.id ?? null
  );
  const [statusFilter, setStatusFilter] = useState<"all" | EnquiryStatus>("all");
  const [noteDraft, setNoteDraft] = useState(
    initialEnquiries[0]?.notes ?? ""
  );

  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [creatingProject, setCreatingProject] = useState(false);

  const [services, setServices] = useState<ServiceItem[]>(initialServices);
  const [pricing, setPricing] = useState<PricingTier[]>(initialPricing);

  const [busyId, setBusyId] = useState<string | null>(null);

  // Project form state
  const [projTitle, setProjTitle] = useState("");
  const [projSlug, setProjSlug] = useState("");
  const [projCategory, setProjCategory] = useState("AI & Web Application");
  const [projYear, setProjYear] = useState("2026");
  const [projTagline, setProjTagline] = useState("");
  const [projDescription, setProjDescription] = useState("");
  const [projChallenge, setProjChallenge] = useState("");
  const [projSolution, setProjSolution] = useState("");
  const [projArchitecture, setProjArchitecture] = useState("");
  const [projImage, setProjImage] = useState("/projects/dashboard.png");
  const [projTech, setProjTech] = useState("Next.js, TypeScript, Tailwind CSS");
  const [projDeliverables, setProjDeliverables] = useState(
    "Responsive Web App\nAPI Integration"
  );
  const [projLiveUrl, setProjLiveUrl] = useState("");
  const [projGithubUrl, setProjGithubUrl] = useState("");

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    toast.success("Signed out");
    router.push("/admin/login");
    router.refresh();
  }

  function selectEnquiry(item: EnquiryItem) {
    setSelectedEnquiryId(item.id);
    setNoteDraft(item.notes ?? "");
  }

  async function handleUpdateEnquiry(
    id: string,
    patch: { status?: EnquiryStatus; notes?: string }
  ) {
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      const data = (await res.json()) as {
        success?: boolean;
        enquiry?: EnquiryItem;
        error?: string;
      };
      if (!res.ok || !data.enquiry) {
        toast.error(data.error || "Failed to update enquiry.");
        return;
      }
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? data.enquiry! : item))
      );
      toast.success("Enquiry updated");
    } catch {
      toast.error("Network error updating enquiry.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleDeleteEnquiry(id: string) {
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        toast.error(data.error || "Failed to delete enquiry.");
        return;
      }
      const next = enquiries.filter((item) => item.id !== id);
      setEnquiries(next);
      if (selectedEnquiryId === id) {
        setSelectedEnquiryId(next[0]?.id ?? null);
        setNoteDraft(next[0]?.notes ?? "");
      }
      toast.success("Enquiry deleted");
    } catch {
      toast.error("Network error deleting enquiry.");
    } finally {
      setBusyId(null);
    }
  }

  function openNewProjectForm() {
    setEditingProject(null);
    setCreatingProject(true);
    setProjTitle("");
    setProjSlug("");
    setProjCategory("AI & Web Application");
    setProjYear("2026");
    setProjTagline("");
    setProjDescription("");
    setProjChallenge("");
    setProjSolution("");
    setProjArchitecture("");
    setProjImage("/projects/dashboard.png");
    setProjTech("Next.js, TypeScript, Tailwind CSS");
    setProjDeliverables("Responsive UI\nProduction API");
    setProjLiveUrl("");
    setProjGithubUrl("");
  }

  function openEditProjectForm(project: ProjectItem) {
    setCreatingProject(false);
    setEditingProject(project);
    setProjTitle(project.title);
    setProjSlug(project.slug);
    setProjCategory(project.category);
    setProjYear(project.year);
    setProjTagline(project.tagline);
    setProjDescription(project.description);
    setProjChallenge(project.challenge);
    setProjSolution(project.solution);
    setProjArchitecture(project.architecture);
    setProjImage(project.image);
    setProjTech(project.tech.join(", "));
    setProjDeliverables(project.deliverables.join("\n"));
    setProjLiveUrl(project.liveUrl ?? "");
    setProjGithubUrl(project.githubUrl ?? "");
  }

  async function handleSaveProject(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const payload = {
      title: projTitle,
      slug: projSlug,
      category: projCategory,
      year: projYear,
      tagline: projTagline,
      description: projDescription,
      challenge: projChallenge,
      solution: projSolution,
      architecture: projArchitecture,
      image: projImage,
      tech: projTech
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      deliverables: projDeliverables
        .split("\n")
        .map((d) => d.trim())
        .filter(Boolean),
      liveUrl: projLiveUrl,
      githubUrl: projGithubUrl,
      featured: true,
    };

    setBusyId("project-form");
    try {
      const url = editingProject
        ? `/api/admin/projects/${editingProject.id}`
        : "/api/admin/projects";
      const method = editingProject ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as {
        success?: boolean;
        project?: ProjectItem;
        error?: string;
      };

      if (!res.ok || !data.project) {
        toast.error(data.error || "Failed to save project.");
        return;
      }

      if (editingProject) {
        setProjects((prev) =>
          prev.map((p) => (p.id === editingProject.id ? data.project! : p))
        );
        toast.success("Project updated");
      } else {
        setProjects((prev) => [...prev, data.project!]);
        toast.success("Project created");
      }

      setEditingProject(null);
      setCreatingProject(false);
    } catch {
      toast.error("Network error saving project.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleDeleteProject(id: string) {
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/projects/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        toast.error(data.error || "Failed to delete project.");
        return;
      }
      setProjects((prev) => prev.filter((p) => p.id !== id));
      toast.success("Project removed");
    } catch {
      toast.error("Network error deleting project.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleSaveService(service: ServiceItem) {
    setBusyId(service.id);
    try {
      const res = await fetch("/api/admin/services", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: service.id,
          title: service.title,
          shortLabel: service.shortLabel,
          description: service.description,
          deliverables: service.deliverables,
          featured: service.featured,
        }),
      });
      const data = (await res.json()) as {
        success?: boolean;
        service?: ServiceItem;
        error?: string;
      };
      if (!res.ok || !data.service) {
        toast.error(data.error || "Failed to update service.");
        return;
      }
      toast.success(`Updated "${data.service.title}"`);
    } catch {
      toast.error("Network error updating service.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleSavePricing(tier: PricingTier) {
    setBusyId(tier.id);
    try {
      const res = await fetch("/api/admin/pricing", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: tier.id,
          name: tier.name,
          tagline: tier.tagline,
          priceRange: tier.priceRange,
          timeline: tier.timeline,
          description: tier.description,
          features: tier.features,
          highlighted: tier.highlighted,
          ctaLabel: tier.ctaLabel,
        }),
      });
      const data = (await res.json()) as {
        success?: boolean;
        tier?: PricingTier;
        error?: string;
      };
      if (!res.ok || !data.tier) {
        toast.error(data.error || "Failed to update pricing tier.");
        return;
      }
      toast.success(`Updated "${data.tier.name}"`);
    } catch {
      toast.error("Network error updating pricing.");
    } finally {
      setBusyId(null);
    }
  }

  const filteredEnquiries =
    statusFilter === "all"
      ? enquiries
      : enquiries.filter((item) => item.status === statusFilter);

  const selectedEnquiry =
    enquiries.find((item) => item.id === selectedEnquiryId) ?? null;

  const inputClass =
    "w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-ring";

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Admin Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <BrandLogo href="/" />
            <span className="hidden rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] text-muted sm:inline-block">
              Admin Console
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-muted md:inline">
              {adminEmail}
            </span>
            <ThemeToggle />
            <Button asChild variant="outline" size="sm">
              <Link href="/" target="_blank">
                Live Site
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Sign Out</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        {/* Storage & Services Status Banner */}
        <div
          className={`mb-8 flex flex-col justify-between gap-3 rounded-2xl border p-4 text-xs sm:flex-row sm:items-center ${
            dbStatus.mode === "supabase"
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200"
              : dbStatus.mode === "local-dev"
                ? "border-indigo-500/30 bg-indigo-500/10 text-indigo-800 dark:text-indigo-200"
                : "border-amber-500/35 bg-amber-500/10 text-amber-800 dark:text-amber-200"
          }`}
        >
          <div className="flex items-start gap-2.5 sm:items-center">
            {dbStatus.persistent ? (
              <Database className="mt-0.5 h-4 w-4 shrink-0 sm:mt-0" />
            ) : (
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 sm:mt-0" />
            )}
            <div>
              <span className="font-semibold uppercase tracking-wider">
                Storage ({dbStatus.mode}):{" "}
              </span>
              <span>{dbStatus.message}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 font-mono">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              Resend: {resendConfigured ? "Configured" : "Not Configured"}
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav
          aria-label="Admin sections"
          className="mb-8 flex flex-wrap gap-2 border-b border-border pb-4"
        >
          {(
            [
              { id: "overview", label: "Overview", icon: LayoutDashboard },
              {
                id: "enquiries",
                label: `Enquiries (${enquiries.length})`,
                icon: Inbox,
              },
              {
                id: "projects",
                label: `Projects (${projects.length})`,
                icon: FolderKanban,
              },
              {
                id: "catalog",
                label: "Services & Pricing",
                icon: Briefcase,
              },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-surface text-muted hover:text-foreground"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* TAB 1: OVERVIEW */}
        {tab === "overview" && (
          <div className="space-y-8">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-border bg-surface p-6">
                <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                  Total Enquiries
                </p>
                <p className="mt-3 text-3xl font-semibold text-foreground">
                  {enquiries.length}
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-surface p-6">
                <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                  New / Unread
                </p>
                <p className="mt-3 text-3xl font-semibold text-accent">
                  {enquiries.filter((e) => e.status === "new").length}
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-surface p-6">
                <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                  Portfolio Projects
                </p>
                <p className="mt-3 text-3xl font-semibold text-foreground">
                  {projects.length}
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-surface p-6">
                <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                  Services &amp; Tiers
                </p>
                <p className="mt-3 text-3xl font-semibold text-foreground">
                  {services.length} / {pricing.length}
                </p>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="rounded-2xl border border-border bg-surface p-6 lg:col-span-7">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold text-foreground">
                    Recent Enquiries
                  </h2>
                  <button
                    type="button"
                    onClick={() => setTab("enquiries")}
                    className="text-xs font-medium text-accent hover:underline"
                  >
                    Manage all
                  </button>
                </div>

                {enquiries.length === 0 ? (
                  <p className="mt-6 text-sm text-muted">
                    No client enquiries recorded yet. Submissions from the
                    contact form appear here automatically when database storage
                    is active.
                  </p>
                ) : (
                  <ul className="mt-4 divide-y divide-border">
                    {enquiries.slice(0, 5).map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-4 py-3.5"
                      >
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            {item.name}{" "}
                            {item.company ? (
                              <span className="text-muted">
                                · {item.company}
                              </span>
                            ) : null}
                          </p>
                          <p className="mt-0.5 text-xs text-muted">
                            {item.serviceRequired} · {item.budgetRange}
                          </p>
                        </div>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] capitalize ${STATUS_BADGE[item.status]}`}
                        >
                          {item.status}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="rounded-2xl border border-border bg-surface p-6 lg:col-span-5">
                <h2 className="text-base font-semibold text-foreground">
                  Environment Checklist
                </h2>
                <ul className="mt-4 space-y-3 text-xs">
                  <li className="flex items-center justify-between rounded-xl border border-border bg-background p-3">
                    <span>Admin Auth (HMAC + scrypt)</span>
                    <span className="inline-flex items-center gap-1 font-mono text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Active
                    </span>
                  </li>
                  <li className="flex items-center justify-between rounded-xl border border-border bg-background p-3">
                    <span>Resend Contact Delivery</span>
                    <span
                      className={`font-mono ${resendConfigured ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"}`}
                    >
                      {resendConfigured ? "Configured" : "Missing Key"}
                    </span>
                  </li>
                  <li className="flex items-center justify-between rounded-xl border border-border bg-background p-3">
                    <span>Supabase PostgreSQL</span>
                    <span
                      className={`font-mono ${dbStatus.mode === "supabase" ? "text-emerald-600 dark:text-emerald-400" : "text-muted"}`}
                    >
                      {dbStatus.mode === "supabase"
                        ? "Connected"
                        : dbStatus.mode}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ENQUIRIES */}
        {tab === "enquiries" && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-border bg-surface p-5 lg:col-span-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
                <h2 className="text-sm font-semibold text-foreground">
                  Client Enquiries
                </h2>
                <select
                  aria-label="Filter enquiries by status"
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(e.target.value as "all" | EnquiryStatus)
                  }
                  className="rounded-lg border border-input bg-background px-2.5 py-1 text-xs"
                >
                  <option value="all">All statuses</option>
                  <option value="new">New</option>
                  <option value="reviewing">Reviewing</option>
                  <option value="replied">Replied</option>
                  <option value="archived">Archived</option>
                </select>
              </div>

              {filteredEnquiries.length === 0 ? (
                <p className="py-10 text-center text-xs text-muted">
                  No enquiries match the selected filter.
                </p>
              ) : (
                <ul className="space-y-2">
                  {filteredEnquiries.map((item) => {
                    const active = item.id === selectedEnquiryId;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => selectEnquiry(item)}
                          className={`w-full rounded-xl border p-3.5 text-left transition ${
                            active
                              ? "border-accent bg-background shadow-xs"
                              : "border-border bg-background/60 hover:border-border-strong"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-foreground">
                              {item.name}
                            </span>
                            <span
                              className={`rounded-full border px-2 py-0.5 font-mono text-[10px] capitalize ${STATUS_BADGE[item.status]}`}
                            >
                              {item.status}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-muted">
                            {item.serviceRequired} · {item.budgetRange}
                          </p>
                          <p className="mt-1 truncate text-xs text-muted">
                            {item.description}
                          </p>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6 lg:col-span-7">
              {!selectedEnquiry ? (
                <p className="py-16 text-center text-sm text-muted">
                  Select an enquiry to view full details and update status.
                </p>
              ) : (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">
                        {selectedEnquiry.name}
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        <a
                          href={`mailto:${selectedEnquiry.email}`}
                          className="text-accent hover:underline"
                        >
                          {selectedEnquiry.email}
                        </a>
                        {selectedEnquiry.company
                          ? ` · ${selectedEnquiry.company}`
                          : ""}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        aria-label="Update enquiry status"
                        value={selectedEnquiry.status}
                        disabled={busyId === selectedEnquiry.id}
                        onChange={(e) =>
                          handleUpdateEnquiry(selectedEnquiry.id, {
                            status: e.target.value as EnquiryStatus,
                          })
                        }
                        className="rounded-lg border border-input bg-background px-3 py-1.5 text-xs font-medium"
                      >
                        <option value="new">New</option>
                        <option value="reviewing">Reviewing</option>
                        <option value="replied">Replied</option>
                        <option value="archived">Archived</option>
                      </select>

                      <Button
                        type="button"
                        variant="destructive"
                        size="icon-sm"
                        aria-label="Delete enquiry"
                        disabled={busyId === selectedEnquiry.id}
                        onClick={() => handleDeleteEnquiry(selectedEnquiry.id)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border border-border bg-background p-3.5">
                      <p className="font-mono text-[10px] text-muted uppercase">
                        Service
                      </p>
                      <p className="mt-1 text-xs font-semibold">
                        {selectedEnquiry.serviceRequired}
                      </p>
                    </div>
                    <div className="rounded-xl border border-border bg-background p-3.5">
                      <p className="font-mono text-[10px] text-muted uppercase">
                        Budget
                      </p>
                      <p className="mt-1 text-xs font-semibold">
                        {selectedEnquiry.budgetRange}
                      </p>
                    </div>
                    <div className="rounded-xl border border-border bg-background p-3.5">
                      <p className="font-mono text-[10px] text-muted uppercase">
                        Received
                      </p>
                      <p className="mt-1 text-xs font-semibold">
                        {new Date(selectedEnquiry.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] text-muted uppercase">
                      Project Description
                    </p>
                    <div className="mt-2 rounded-xl border border-border bg-background p-4 text-sm leading-6 whitespace-pre-wrap text-foreground">
                      {selectedEnquiry.description}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-notes"
                      className="font-mono text-[11px] text-muted uppercase"
                    >
                      Internal Admin Notes
                    </label>
                    <textarea
                      id="enquiry-notes"
                      rows={3}
                      value={noteDraft}
                      onChange={(e) => setNoteDraft(e.target.value)}
                      placeholder="Add private follow-up notes..."
                      className={`${inputClass} mt-2`}
                    />
                    <div className="mt-3 flex justify-end">
                      <Button
                        type="button"
                        size="sm"
                        disabled={busyId === selectedEnquiry.id}
                        onClick={() =>
                          handleUpdateEnquiry(selectedEnquiry.id, {
                            notes: noteDraft,
                          })
                        }
                      >
                        Save Notes
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: PROJECTS */}
        {tab === "projects" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Portfolio Projects</h2>
              <Button type="button" size="sm" onClick={openNewProjectForm}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add Project
              </Button>
            </div>

            {(creatingProject || editingProject) && (
              <form
                onSubmit={handleSaveProject}
                className="rounded-2xl border border-accent/40 bg-surface p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold">
                    {editingProject
                      ? `Edit Project: ${editingProject.title}`
                      : "Create New Project"}
                  </h3>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setCreatingProject(false);
                      setEditingProject(null);
                    }}
                  >
                    Cancel
                  </Button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <label className="mb-1 block text-xs font-medium">
                      Title
                    </label>
                    <input
                      required
                      value={projTitle}
                      onChange={(e) => setProjTitle(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium">
                      Slug
                    </label>
                    <input
                      required
                      value={projSlug}
                      onChange={(e) => setProjSlug(e.target.value)}
                      placeholder="my-project-slug"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium">
                      Category
                    </label>
                    <input
                      required
                      value={projCategory}
                      onChange={(e) => setProjCategory(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium">
                      Year
                    </label>
                    <input
                      required
                      value={projYear}
                      onChange={(e) => setProjYear(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium">
                      Tagline
                    </label>
                    <input
                      required
                      value={projTagline}
                      onChange={(e) => setProjTagline(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium">
                      Image Path or URL
                    </label>
                    <input
                      required
                      value={projImage}
                      onChange={(e) => setProjImage(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={projDescription}
                    onChange={(e) => setProjDescription(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-xs font-medium">
                      Challenge
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={projChallenge}
                      onChange={(e) => setProjChallenge(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium">
                      Solution
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={projSolution}
                      onChange={(e) => setProjSolution(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium">
                      Architecture
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={projArchitecture}
                      onChange={(e) => setProjArchitecture(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium">
                      Tech Stack (comma separated)
                    </label>
                    <input
                      required
                      value={projTech}
                      onChange={(e) => setProjTech(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium">
                      Deliverables (one per line)
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={projDeliverables}
                      onChange={(e) => setProjDeliverables(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium">
                      Live Demo URL (optional)
                    </label>
                    <input
                      value={projLiveUrl}
                      onChange={(e) => setProjLiveUrl(e.target.value)}
                      placeholder="https://..."
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium">
                      GitHub Repository URL (optional)
                    </label>
                    <input
                      value={projGithubUrl}
                      onChange={(e) => setProjGithubUrl(e.target.value)}
                      placeholder="https://github.com/..."
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2">
                  <Button
                    type="submit"
                    size="sm"
                    disabled={busyId === "project-form"}
                  >
                    {editingProject ? "Save Changes" : "Create Project"}
                  </Button>
                </div>
              </form>
            )}

            <div className="grid gap-5 md:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6"
                >
                  <div>
                    <p className="font-mono text-[11px] text-accent uppercase">
                      {project.category} · {project.year}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-muted">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-border pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => openEditProjectForm(project)}
                    >
                      Edit
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon-sm"
                      aria-label={`Delete ${project.title}`}
                      disabled={busyId === project.id}
                      onClick={() => handleDeleteProject(project.id)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: SERVICES & PRICING */}
        {tab === "catalog" && (
          <div className="space-y-12">
            {/* Services Editor */}
            <section>
              <h2 className="text-lg font-semibold">Services Catalog</h2>
              <p className="mt-1 text-xs text-muted">
                Edit service titles, labels, and descriptions displayed on the
                public homepage.
              </p>

              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {services.map((service) => (
                  <div
                    key={service.id}
                    className="rounded-2xl border border-border bg-surface p-5 space-y-3"
                  >
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[11px] font-medium text-muted">
                          Title
                        </label>
                        <input
                          value={service.title}
                          onChange={(e) =>
                            setServices((prev) =>
                              prev.map((s) =>
                                s.id === service.id
                                  ? { ...s, title: e.target.value }
                                  : s
                              )
                            )
                          }
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] font-medium text-muted">
                          Short Label
                        </label>
                        <input
                          value={service.shortLabel}
                          onChange={(e) =>
                            setServices((prev) =>
                              prev.map((s) =>
                                s.id === service.id
                                  ? { ...s, shortLabel: e.target.value }
                                  : s
                              )
                            )
                          }
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-muted">
                        Description
                      </label>
                      <textarea
                        rows={2}
                        value={service.description}
                        onChange={(e) =>
                          setServices((prev) =>
                            prev.map((s) =>
                              s.id === service.id
                                ? { ...s, description: e.target.value }
                                : s
                            )
                          )
                        }
                        className={inputClass}
                      />
                    </div>

                    <div className="flex justify-end">
                      <Button
                        type="button"
                        size="sm"
                        disabled={busyId === service.id}
                        onClick={() => handleSaveService(service)}
                      >
                        Save Service
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Pricing Editor */}
            <section>
              <h2 className="text-lg font-semibold">Pricing Packages</h2>
              <p className="mt-1 text-xs text-muted">
                Manage pricing ranges, timelines, and package descriptions.
              </p>

              <div className="mt-5 grid gap-5 lg:grid-cols-3">
                {pricing.map((tier) => (
                  <div
                    key={tier.id}
                    className="rounded-2xl border border-border bg-surface p-5 space-y-3"
                  >
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-muted">
                        Package Name
                      </label>
                      <input
                        value={tier.name}
                        onChange={(e) =>
                          setPricing((prev) =>
                            prev.map((p) =>
                              p.id === tier.id
                                ? { ...p, name: e.target.value }
                                : p
                            )
                          )
                        }
                        className={inputClass}
                      />
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[11px] font-medium text-muted">
                          Price Range
                        </label>
                        <input
                          value={tier.priceRange}
                          onChange={(e) =>
                            setPricing((prev) =>
                              prev.map((p) =>
                                p.id === tier.id
                                  ? { ...p, priceRange: e.target.value }
                                  : p
                              )
                            )
                          }
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] font-medium text-muted">
                          Timeline
                        </label>
                        <input
                          value={tier.timeline}
                          onChange={(e) =>
                            setPricing((prev) =>
                              prev.map((p) =>
                                p.id === tier.id
                                  ? { ...p, timeline: e.target.value }
                                  : p
                              )
                            )
                          }
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-muted">
                        Description
                      </label>
                      <textarea
                        rows={2}
                        value={tier.description}
                        onChange={(e) =>
                          setPricing((prev) =>
                            prev.map((p) =>
                              p.id === tier.id
                                ? { ...p, description: e.target.value }
                                : p
                            )
                          )
                        }
                        className={inputClass}
                      />
                    </div>

                    <div className="flex justify-end">
                      <Button
                        type="button"
                        size="sm"
                        disabled={busyId === tier.id}
                        onClick={() => handleSavePricing(tier)}
                      >
                        Save Package
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
