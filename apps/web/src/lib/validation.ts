import { z } from "zod";
import { BUDGET_RANGES } from "@/data/seed";

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters for your name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Email address is too long."),
  company: z
    .string()
    .trim()
    .max(120, "Company name must be 120 characters or fewer.")
    .optional()
    .default(""),
  serviceRequired: z
    .string()
    .trim()
    .min(2, "Please select a service.")
    .max(100),
  budgetRange: z
    .string()
    .trim()
    .refine(
      (val) => (BUDGET_RANGES as readonly string[]).includes(val),
      "Please select a budget range."
    ),
  description: z
    .string()
    .trim()
    .min(15, "Please share at least 15 characters describing your project.")
    .max(5000, "Project description must be 5,000 characters or fewer."),
  website: z.string().max(200).optional().default(""),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid admin email."),
  password: z.string().min(1, "Password is required.").max(200),
});

export const enquiryUpdateSchema = z.object({
  status: z.enum(["new", "reviewing", "replied", "archived"]).optional(),
  notes: z.string().trim().max(2000).optional(),
});

const safeUrlSchema = z
  .string()
  .trim()
  .refine(
    (val) => val === "" || /^https?:\/\/.+/i.test(val),
    "URL must start with http:// or https://"
  )
  .optional()
  .transform((val) => (val && val.length > 0 ? val : undefined));

export const projectSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug must be lowercase alphanumeric with hyphens."
    ),
  title: z.string().trim().min(2).max(120),
  category: z.string().trim().min(2).max(60),
  tagline: z.string().trim().min(5).max(200),
  description: z.string().trim().min(10).max(1500),
  challenge: z.string().trim().min(10).max(2000),
  solution: z.string().trim().min(10).max(2000),
  architecture: z.string().trim().min(10).max(2000),
  deliverables: z.array(z.string().trim().min(2).max(160)).min(1).max(10),
  image: z
    .string()
    .trim()
    .refine(
      (val) => val.startsWith("/") || /^https?:\/\/.+/i.test(val),
      "Image must be a local path starting with / or a valid https URL."
    ),
  tech: z.array(z.string().trim().min(1).max(40)).min(1).max(12),
  liveUrl: safeUrlSchema,
  githubUrl: safeUrlSchema,
  featured: z.boolean().default(true),
  year: z.string().trim().regex(/^\d{4}$/, "Year must be 4 digits."),
});

export const serviceUpdateSchema = z.object({
  id: z.string().trim().min(1),
  title: z.string().trim().min(2).max(100),
  shortLabel: z.string().trim().min(2).max(60),
  description: z.string().trim().min(10).max(600),
  deliverables: z.array(z.string().trim().min(2).max(140)).min(1).max(8),
  featured: z.boolean(),
});

export const pricingUpdateSchema = z.object({
  id: z.string().trim().min(1),
  name: z.string().trim().min(2).max(80),
  tagline: z.string().trim().min(4).max(160),
  priceRange: z.string().trim().min(2).max(60),
  timeline: z.string().trim().min(2).max(60),
  description: z.string().trim().min(10).max(400),
  features: z.array(z.string().trim().min(2).max(160)).min(1).max(10),
  highlighted: z.boolean(),
  ctaLabel: z.string().trim().min(2).max(60),
});
