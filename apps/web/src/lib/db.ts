import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import {
  DEFAULT_PRICING,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
} from "@/data/seed";
import type {
  DatabaseStatus,
  EnquiryItem,
  EnquiryStatus,
  PricingTier,
  ProjectItem,
  ServiceItem,
  StudioDatabase,
} from "@/types/studio";

const LOCAL_DATA_DIR = path.join(process.cwd(), ".data");
const LOCAL_DB_PATH = path.join(LOCAL_DATA_DIR, "studio-db.json");

function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.SUPABASE_URL?.trim() &&
      process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  );
}

export function getDatabaseStatus(): DatabaseStatus {
  if (isSupabaseConfigured()) {
    return {
      mode: "supabase",
      persistent: true,
      configured: true,
      message: "Connected to Supabase PostgreSQL.",
    };
  }

  if (process.env.NODE_ENV !== "production") {
    return {
      mode: "local-dev",
      persistent: true,
      configured: true,
      message:
        "Using local development file store (.data/studio-db.json). Configure SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY for production.",
    };
  }

  return {
    mode: "unconfigured-production",
    persistent: false,
    configured: false,
    message:
      "External database credentials (SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY) are not configured. Public views use built-in defaults; admin persistence is disabled.",
  };
}

function getDefaultDb(): StudioDatabase {
  return {
    services: structuredClone(DEFAULT_SERVICES),
    projects: structuredClone(DEFAULT_PROJECTS),
    pricing: structuredClone(DEFAULT_PRICING),
    enquiries: [],
  };
}

async function readLocalDb(): Promise<StudioDatabase> {
  try {
    const raw = await fs.readFile(LOCAL_DB_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<StudioDatabase>;
    return {
      services:
        Array.isArray(parsed.services) && parsed.services.length > 0
          ? parsed.services
          : structuredClone(DEFAULT_SERVICES),
      projects:
        Array.isArray(parsed.projects) && parsed.projects.length > 0
          ? parsed.projects
          : structuredClone(DEFAULT_PROJECTS),
      pricing:
        Array.isArray(parsed.pricing) && parsed.pricing.length > 0
          ? parsed.pricing
          : structuredClone(DEFAULT_PRICING),
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
    };
  } catch {
    const initial = getDefaultDb();
    await writeLocalDb(initial);
    return initial;
  }
}

async function writeLocalDb(data: StudioDatabase): Promise<void> {
  await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
  await fs.writeFile(LOCAL_DB_PATH, JSON.stringify(data, null, 2), "utf8");
}

async function supabaseFetch<T>(
  tablePath: string,
  init?: RequestInit
): Promise<T> {
  const baseUrl = process.env.SUPABASE_URL!.replace(/\/$/, "");
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

  const res = await fetch(`${baseUrl}/rest/v1/${tablePath}`, {
    ...init,
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Supabase request failed (${res.status}): ${text}`);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

// ---------- SERVICES ----------

export async function getServices(): Promise<ServiceItem[]> {
  const status = getDatabaseStatus();

  if (status.mode === "supabase") {
    try {
      const rows = await supabaseFetch<Array<{
        id: string;
        slug: string;
        title: string;
        short_label: string;
        description: string;
        deliverables: string[];
        icon_name: ServiceItem["iconName"];
        featured: boolean;
        sort_order: number;
      }>>("services?select=*&order=sort_order.asc");

      if (rows && rows.length > 0) {
        return rows.map((row) => ({
          id: row.id,
          slug: row.slug,
          title: row.title,
          shortLabel: row.short_label,
          description: row.description,
          deliverables: Array.isArray(row.deliverables) ? row.deliverables : [],
          iconName: row.icon_name,
          featured: Boolean(row.featured),
          order: row.sort_order ?? 0,
        }));
      }
    } catch (error) {
      console.error("Supabase getServices fallback:", error);
    }
    return structuredClone(DEFAULT_SERVICES);
  }

  if (status.mode === "local-dev") {
    const db = await readLocalDb();
    return [...db.services].sort((a, b) => a.order - b.order);
  }

  return structuredClone(DEFAULT_SERVICES);
}

export async function updateService(
  id: string,
  patch: Partial<Pick<ServiceItem, "title" | "shortLabel" | "description" | "deliverables" | "featured">>
): Promise<ServiceItem | null> {
  const status = getDatabaseStatus();
  if (!status.persistent) {
    throw new Error(status.message);
  }

  if (status.mode === "supabase") {
    const payload: Record<string, unknown> = {};
    if (patch.title !== undefined) payload.title = patch.title;
    if (patch.shortLabel !== undefined) payload.short_label = patch.shortLabel;
    if (patch.description !== undefined) payload.description = patch.description;
    if (patch.deliverables !== undefined) payload.deliverables = patch.deliverables;
    if (patch.featured !== undefined) payload.featured = patch.featured;

    const rows = await supabaseFetch<Array<{
      id: string;
      slug: string;
      title: string;
      short_label: string;
      description: string;
      deliverables: string[];
      icon_name: ServiceItem["iconName"];
      featured: boolean;
      sort_order: number;
    }>>(`services?id=eq.${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify(payload),
    });

    const row = rows[0];
    if (!row) return null;
    return {
      id: row.id,
      slug: row.slug,
      title: row.title,
      shortLabel: row.short_label,
      description: row.description,
      deliverables: row.deliverables ?? [],
      iconName: row.icon_name,
      featured: row.featured,
      order: row.sort_order ?? 0,
    };
  }

  const db = await readLocalDb();
  const idx = db.services.findIndex((s) => s.id === id);
  if (idx === -1) return null;

  db.services[idx] = { ...db.services[idx], ...patch };
  await writeLocalDb(db);
  return db.services[idx];
}

// ---------- PRICING ----------

export async function getPricingTiers(): Promise<PricingTier[]> {
  const status = getDatabaseStatus();

  if (status.mode === "supabase") {
    try {
      const rows = await supabaseFetch<Array<{
        id: string;
        slug: string;
        name: string;
        tagline: string;
        price_range: string;
        timeline: string;
        description: string;
        features: string[];
        highlighted: boolean;
        cta_label: string;
        sort_order: number;
      }>>("pricing_tiers?select=*&order=sort_order.asc");

      if (rows && rows.length > 0) {
        return rows.map((row) => ({
          id: row.id,
          slug: row.slug,
          name: row.name,
          tagline: row.tagline,
          priceRange: row.price_range,
          timeline: row.timeline,
          description: row.description,
          features: Array.isArray(row.features) ? row.features : [],
          highlighted: Boolean(row.highlighted),
          ctaLabel: row.cta_label,
          order: row.sort_order ?? 0,
        }));
      }
    } catch (error) {
      console.error("Supabase getPricingTiers fallback:", error);
    }
    return structuredClone(DEFAULT_PRICING);
  }

  if (status.mode === "local-dev") {
    const db = await readLocalDb();
    return [...db.pricing].sort((a, b) => a.order - b.order);
  }

  return structuredClone(DEFAULT_PRICING);
}

export async function updatePricingTier(
  id: string,
  patch: Partial<
    Pick<
      PricingTier,
      "name" | "tagline" | "priceRange" | "timeline" | "description" | "features" | "highlighted" | "ctaLabel"
    >
  >
): Promise<PricingTier | null> {
  const status = getDatabaseStatus();
  if (!status.persistent) {
    throw new Error(status.message);
  }

  if (status.mode === "supabase") {
    const payload: Record<string, unknown> = {};
    if (patch.name !== undefined) payload.name = patch.name;
    if (patch.tagline !== undefined) payload.tagline = patch.tagline;
    if (patch.priceRange !== undefined) payload.price_range = patch.priceRange;
    if (patch.timeline !== undefined) payload.timeline = patch.timeline;
    if (patch.description !== undefined) payload.description = patch.description;
    if (patch.features !== undefined) payload.features = patch.features;
    if (patch.highlighted !== undefined) payload.highlighted = patch.highlighted;
    if (patch.ctaLabel !== undefined) payload.cta_label = patch.ctaLabel;

    const rows = await supabaseFetch<Array<{
      id: string;
      slug: string;
      name: string;
      tagline: string;
      price_range: string;
      timeline: string;
      description: string;
      features: string[];
      highlighted: boolean;
      cta_label: string;
      sort_order: number;
    }>>(`pricing_tiers?id=eq.${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify(payload),
    });

    const row = rows[0];
    if (!row) return null;
    return {
      id: row.id,
      slug: row.slug,
      name: row.name,
      tagline: row.tagline,
      priceRange: row.price_range,
      timeline: row.timeline,
      description: row.description,
      features: row.features ?? [],
      highlighted: row.highlighted,
      ctaLabel: row.cta_label,
      order: row.sort_order ?? 0,
    };
  }

  const db = await readLocalDb();
  const idx = db.pricing.findIndex((p) => p.id === id);
  if (idx === -1) return null;

  db.pricing[idx] = { ...db.pricing[idx], ...patch };
  await writeLocalDb(db);
  return db.pricing[idx];
}

// ---------- PROJECTS ----------

interface SupabaseProjectRow {
  id: string;
  slug: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  challenge: string;
  solution: string;
  architecture: string;
  deliverables: string[];
  image: string;
  tech: string[];
  live_url: string | null;
  github_url: string | null;
  featured: boolean;
  year: string;
  sort_order: number;
}

function mapSupabaseProject(row: SupabaseProjectRow): ProjectItem {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category,
    tagline: row.tagline,
    description: row.description,
    challenge: row.challenge,
    solution: row.solution,
    architecture: row.architecture,
    deliverables: Array.isArray(row.deliverables) ? row.deliverables : [],
    image: row.image,
    tech: Array.isArray(row.tech) ? row.tech : [],
    liveUrl: row.live_url ?? undefined,
    githubUrl: row.github_url ?? undefined,
    featured: Boolean(row.featured),
    year: row.year,
    order: row.sort_order ?? 0,
  };
}

export async function getProjects(): Promise<ProjectItem[]> {
  const status = getDatabaseStatus();

  if (status.mode === "supabase") {
    try {
      const rows = await supabaseFetch<SupabaseProjectRow[]>(
        "projects?select=*&order=sort_order.asc"
      );
      if (rows && rows.length > 0) {
        return rows.map(mapSupabaseProject);
      }
    } catch (error) {
      console.error("Supabase getProjects fallback:", error);
    }
    return structuredClone(DEFAULT_PROJECTS);
  }

  if (status.mode === "local-dev") {
    const db = await readLocalDb();
    return [...db.projects].sort((a, b) => a.order - b.order);
  }

  return structuredClone(DEFAULT_PROJECTS);
}

export async function getProjectBySlug(
  slug: string
): Promise<ProjectItem | null> {
  const projects = await getProjects();
  return projects.find((project) => project.slug === slug) ?? null;
}

export async function createProject(
  input: Omit<ProjectItem, "id" | "order">
): Promise<ProjectItem> {
  const status = getDatabaseStatus();
  if (!status.persistent) {
    throw new Error(status.message);
  }

  const id = `proj-${crypto.randomUUID().slice(0, 8)}`;

  if (status.mode === "supabase") {
    const existing = await getProjects();
    const nextOrder =
      existing.reduce((max, p) => Math.max(max, p.order), 0) + 1;

    const rows = await supabaseFetch<SupabaseProjectRow[]>("projects", {
      method: "POST",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify({
        id,
        slug: input.slug,
        title: input.title,
        category: input.category,
        tagline: input.tagline,
        description: input.description,
        challenge: input.challenge,
        solution: input.solution,
        architecture: input.architecture,
        deliverables: input.deliverables,
        image: input.image,
        tech: input.tech,
        live_url: input.liveUrl || null,
        github_url: input.githubUrl || null,
        featured: input.featured,
        year: input.year,
        sort_order: nextOrder,
      }),
    });

    return mapSupabaseProject(rows[0]);
  }

  const db = await readLocalDb();
  if (db.projects.some((p) => p.slug === input.slug)) {
    throw new Error("A project with this slug already exists.");
  }

  const nextOrder =
    db.projects.reduce((max, p) => Math.max(max, p.order), 0) + 1;

  const created: ProjectItem = {
    ...input,
    id,
    order: nextOrder,
  };

  db.projects.push(created);
  await writeLocalDb(db);
  return created;
}

export async function updateProject(
  id: string,
  patch: Partial<Omit<ProjectItem, "id">>
): Promise<ProjectItem | null> {
  const status = getDatabaseStatus();
  if (!status.persistent) {
    throw new Error(status.message);
  }

  if (status.mode === "supabase") {
    const payload: Record<string, unknown> = {};
    if (patch.slug !== undefined) payload.slug = patch.slug;
    if (patch.title !== undefined) payload.title = patch.title;
    if (patch.category !== undefined) payload.category = patch.category;
    if (patch.tagline !== undefined) payload.tagline = patch.tagline;
    if (patch.description !== undefined) payload.description = patch.description;
    if (patch.challenge !== undefined) payload.challenge = patch.challenge;
    if (patch.solution !== undefined) payload.solution = patch.solution;
    if (patch.architecture !== undefined) payload.architecture = patch.architecture;
    if (patch.deliverables !== undefined) payload.deliverables = patch.deliverables;
    if (patch.image !== undefined) payload.image = patch.image;
    if (patch.tech !== undefined) payload.tech = patch.tech;
    if (patch.liveUrl !== undefined) payload.live_url = patch.liveUrl || null;
    if (patch.githubUrl !== undefined) payload.github_url = patch.githubUrl || null;
    if (patch.featured !== undefined) payload.featured = patch.featured;
    if (patch.year !== undefined) payload.year = patch.year;
    if (patch.order !== undefined) payload.sort_order = patch.order;

    const rows = await supabaseFetch<SupabaseProjectRow[]>(
      `projects?id=eq.${encodeURIComponent(id)}`,
      {
        method: "PATCH",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify(payload),
      }
    );

    return rows[0] ? mapSupabaseProject(rows[0]) : null;
  }

  const db = await readLocalDb();
  const idx = db.projects.findIndex((p) => p.id === id);
  if (idx === -1) return null;

  db.projects[idx] = { ...db.projects[idx], ...patch };
  await writeLocalDb(db);
  return db.projects[idx];
}

export async function deleteProject(id: string): Promise<boolean> {
  const status = getDatabaseStatus();
  if (!status.persistent) {
    throw new Error(status.message);
  }

  if (status.mode === "supabase") {
    await supabaseFetch<void>(`projects?id=eq.${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    return true;
  }

  const db = await readLocalDb();
  const initialLen = db.projects.length;
  db.projects = db.projects.filter((p) => p.id !== id);
  if (db.projects.length === initialLen) return false;
  await writeLocalDb(db);
  return true;
}

// ---------- ENQUIRIES ----------

interface SupabaseEnquiryRow {
  id: string;
  name: string;
  email: string;
  company: string;
  service_required: string;
  budget_range: string;
  description: string;
  status: EnquiryStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

function mapSupabaseEnquiry(row: SupabaseEnquiryRow): EnquiryItem {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    company: row.company,
    serviceRequired: row.service_required,
    budgetRange: row.budget_range,
    description: row.description,
    status: row.status,
    notes: row.notes ?? undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function getEnquiries(): Promise<EnquiryItem[]> {
  const status = getDatabaseStatus();

  if (status.mode === "supabase") {
    const rows = await supabaseFetch<SupabaseEnquiryRow[]>(
      "enquiries?select=*&order=created_at.desc"
    );
    return (rows ?? []).map(mapSupabaseEnquiry);
  }

  if (status.mode === "local-dev") {
    const db = await readLocalDb();
    return [...db.enquiries].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  return [];
}

export async function createEnquiry(input: {
  name: string;
  email: string;
  company: string;
  serviceRequired: string;
  budgetRange: string;
  description: string;
}): Promise<{ saved: boolean; enquiry?: EnquiryItem }> {
  const status = getDatabaseStatus();

  if (!status.persistent) {
    return { saved: false };
  }

  const now = new Date().toISOString();
  const id = `enq-${crypto.randomUUID().slice(0, 10)}`;

  if (status.mode === "supabase") {
    const rows = await supabaseFetch<SupabaseEnquiryRow[]>("enquiries", {
      method: "POST",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify({
        id,
        name: input.name,
        email: input.email,
        company: input.company,
        service_required: input.serviceRequired,
        budget_range: input.budgetRange,
        description: input.description,
        status: "new",
        notes: null,
        created_at: now,
        updated_at: now,
      }),
    });
    return { saved: true, enquiry: mapSupabaseEnquiry(rows[0]) };
  }

  const db = await readLocalDb();
  const created: EnquiryItem = {
    id,
    ...input,
    status: "new",
    createdAt: now,
    updatedAt: now,
  };
  db.enquiries.unshift(created);
  await writeLocalDb(db);
  return { saved: true, enquiry: created };
}

export async function updateEnquiry(
  id: string,
  patch: { status?: EnquiryStatus; notes?: string }
): Promise<EnquiryItem | null> {
  const status = getDatabaseStatus();
  if (!status.persistent) {
    throw new Error(status.message);
  }

  const now = new Date().toISOString();

  if (status.mode === "supabase") {
    const payload: Record<string, unknown> = { updated_at: now };
    if (patch.status !== undefined) payload.status = patch.status;
    if (patch.notes !== undefined) payload.notes = patch.notes;

    const rows = await supabaseFetch<SupabaseEnquiryRow[]>(
      `enquiries?id=eq.${encodeURIComponent(id)}`,
      {
        method: "PATCH",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify(payload),
      }
    );

    return rows[0] ? mapSupabaseEnquiry(rows[0]) : null;
  }

  const db = await readLocalDb();
  const idx = db.enquiries.findIndex((e) => e.id === id);
  if (idx === -1) return null;

  db.enquiries[idx] = {
    ...db.enquiries[idx],
    ...patch,
    updatedAt: now,
  };
  await writeLocalDb(db);
  return db.enquiries[idx];
}

export async function deleteEnquiry(id: string): Promise<boolean> {
  const status = getDatabaseStatus();
  if (!status.persistent) {
    throw new Error(status.message);
  }

  if (status.mode === "supabase") {
    await supabaseFetch<void>(`enquiries?id=eq.${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    return true;
  }

  const db = await readLocalDb();
  const initialLen = db.enquiries.length;
  db.enquiries = db.enquiries.filter((e) => e.id !== id);
  if (db.enquiries.length === initialLen) return false;
  await writeLocalDb(db);
  return true;
}
