export type EnquiryStatus = "new" | "reviewing" | "replied" | "archived";

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortLabel: string;
  description: string;
  deliverables: string[];
  iconName:
    | "brain"
    | "globe"
    | "layers"
    | "palette"
    | "workflow"
    | "shopping-bag"
    | "code";
  featured: boolean;
  order: number;
}

export interface ProjectItem {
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
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  year: string;
  order: number;
}

export interface PricingTier {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  priceRange: string;
  timeline: string;
  description: string;
  features: string[];
  highlighted: boolean;
  ctaLabel: string;
  order: number;
}

export interface EnquiryItem {
  id: string;
  name: string;
  email: string;
  company: string;
  serviceRequired: string;
  budgetRange: string;
  description: string;
  status: EnquiryStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface StudioDatabase {
  services: ServiceItem[];
  projects: ProjectItem[];
  pricing: PricingTier[];
  enquiries: EnquiryItem[];
}

export interface DatabaseStatus {
  mode: "supabase" | "local-dev" | "unconfigured-production";
  persistent: boolean;
  configured: boolean;
  message: string;
}
