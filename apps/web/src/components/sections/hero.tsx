"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Cpu, Layers, Workflow } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/common/magnetic";

const ARCHITECTURE_VIEWS = [
  {
    id: "ai",
    label: "AI Systems",
    icon: Cpu,
    title: "Production AI Pipelines",
    summary:
      "Structured LLM workflows, retrieval-augmented generation, and reliable agent tool execution built for real operations.",
    layers: [
      { key: "Orchestration", value: "Type-safe Tool & Agent Router" },
      { key: "Context", value: "Hybrid Vector + Metadata Retrieval" },
      { key: "Reliability", value: "Schema Validation & Fallback Guardrails" },
    ],
  },
  {
    id: "web",
    label: "Web & SaaS",
    icon: Layers,
    title: "Full-Stack Product Engineering",
    summary:
      "Server-first Next.js and TypeScript platforms engineered for speed, accessibility, multi-tenancy, and clean maintainability.",
    layers: [
      { key: "Frontend", value: "Next.js 16 · React 19 · Tailwind v4" },
      { key: "Backend", value: "Validated APIs · Auth · PostgreSQL" },
      { key: "Quality", value: "WCAG Contrast · Core Web Vitals" },
    ],
  },
  {
    id: "ops",
    label: "Automation",
    icon: Workflow,
    title: "Connected Workflow Ops",
    summary:
      "Event-driven integrations connecting forms, CRMs, email delivery, and internal dashboards without manual bottlenecks.",
    layers: [
      { key: "Triggers", value: "Webhooks · Scheduled Jobs · Forms" },
      { key: "Processing", value: "Classification · Enrichment · Routing" },
      { key: "Delivery", value: "Resend Notifications · Audit Logs" },
    ],
  },
] as const;

const CORE_STACK = [
  "Next.js",
  "React 19",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Python",
  "OpenAI / LLMs",
  "PostgreSQL",
] as const;

export function Hero() {
  const [activeTab, setActiveTab] = useState<string>("ai");
  const currentView =
    ARCHITECTURE_VIEWS.find((view) => view.id === activeTab) ??
    ARCHITECTURE_VIEWS[0];

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border pt-28 pb-16 lg:pt-36 lg:pb-24"
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-55 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Headline, positioning, CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-3.5 py-1.5 text-xs font-medium text-foreground">
              <span
                className="h-1.5 w-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              AI &amp; Software Engineering Studio
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-[-0.035em] text-foreground sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]">
              Build the Future{" "}
              <span className="text-accent">with AI.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              ArkAelius Studio partners with founders and modern teams to design
              and engineer intelligent software—from custom AI workflows and
              SaaS platforms to refined full-stack web products.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Magnetic>
                <Button asChild size="lg">
                  <Link href="/#contact">
                    Start a Project
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </Magnetic>

              <Button asChild variant="outline" size="lg">
                <Link href="/#projects">
                  Explore Projects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                  Focus
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-foreground">
                  AI, SaaS &amp; Web Systems
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                  Execution
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-foreground">
                  Design + Engineering Unified
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                  Standard
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-foreground">
                  Production-Grade Handover
                </dd>
              </div>
            </dl>
          </motion.div>

          {/* Right column: Interactive Studio Architecture Console */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-border-strong bg-surface p-5 shadow-sm sm:p-6">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
                    Studio Blueprint
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-foreground">
                    How we architect products
                  </p>
                </div>
                <span className="rounded-full border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-muted">
                  v2.0
                </span>
              </div>

              {/* Interactive capability switcher */}
              <div
                role="tablist"
                aria-label="Architecture capabilities"
                className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl border border-border bg-background p-1"
              >
                {ARCHITECTURE_VIEWS.map((view) => {
                  const Icon = view.icon;
                  const active = view.id === currentView.id;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(view.id)}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        active
                          ? "bg-primary text-primary-foreground shadow-xs"
                          : "text-muted hover:text-foreground"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{view.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Selected view detail */}
              <div className="mt-5 rounded-xl border border-border bg-background p-5">
                <h2 className="text-base font-semibold text-foreground">
                  {currentView.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {currentView.summary}
                </p>

                <div className="mt-5 space-y-2.5">
                  {currentView.layers.map((layer) => (
                    <div
                      key={layer.key}
                      className="flex flex-col gap-0.5 rounded-lg border border-border bg-surface px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <span className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
                        {layer.key}
                      </span>
                      <span className="text-xs font-medium text-foreground">
                        {layer.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Engineering Stack Bar */}
        <div className="mt-16 border-t border-border pt-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
              Core Engineering Stack
            </p>
            <ul className="flex flex-wrap gap-2">
              {CORE_STACK.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
