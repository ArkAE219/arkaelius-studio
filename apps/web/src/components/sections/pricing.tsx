"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { PricingTier } from "@/types/studio";

interface PricingProps {
  tiers: PricingTier[];
}

export function Pricing({ tiers }: PricingProps) {
  function handleChooseTier(tier: PricingTier) {
    let budgetRange = "Not sure yet";
    if (tier.slug === "launch-mvp") budgetRange = "$3,500 – $7,000";
    if (tier.slug === "growth-saas") budgetRange = "$7,000 – $15,000";

    window.dispatchEvent(
      new CustomEvent("arkaelius:prefill-contact", {
        detail: { budgetRange },
      })
    );
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      id="pricing"
      className="border-b border-border bg-surface/50 py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
              Pricing &amp; Engagement
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Transparent scope, built around deliverables.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-muted sm:text-base">
            Every project is quoted clearly after discovery based on exact
            technical requirements, timeline, and integrations.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {tiers.map((tier, index) => (
            <motion.article
              key={tier.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className={`flex flex-col justify-between rounded-2xl border p-8 transition-colors ${
                tier.highlighted
                  ? "border-accent/60 bg-background shadow-sm"
                  : "border-border bg-background hover:border-border-strong"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-foreground">
                    {tier.name}
                  </h3>
                  {tier.highlighted && (
                    <span className="rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[11px] font-medium text-accent">
                      Most Common
                    </span>
                  )}
                </div>

                <p className="mt-2 text-xs leading-5 text-muted">
                  {tier.tagline}
                </p>

                <div className="mt-6 border-y border-border py-5">
                  <p className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    {tier.priceRange}
                  </p>
                  <p className="mt-1 font-mono text-xs text-muted">
                    Typical timeline: {tier.timeline}
                  </p>
                </div>

                <p className="mt-5 text-sm leading-6 text-muted">
                  {tier.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-foreground"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4">
                <Button
                  type="button"
                  onClick={() => handleChooseTier(tier)}
                  variant={tier.highlighted ? "accent" : "outline"}
                  size="lg"
                  className="w-full"
                >
                  {tier.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Custom project banner */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-background p-7 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-base font-semibold text-foreground">
              Have a unique architecture or specific budget constraints?
            </h3>
            <p className="mt-1 text-sm text-muted">
              Share your requirements and we will prepare a milestone breakdown
              tailored to your product goals.
            </p>
          </div>
          <Button
            type="button"
            variant="default"
            onClick={() => {
              window.dispatchEvent(
                new CustomEvent("arkaelius:prefill-contact", {
                  detail: {
                    serviceRequired: "Custom Software Solutions",
                    budgetRange: "Not sure yet",
                  },
                })
              );
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Request Custom Proposal
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
