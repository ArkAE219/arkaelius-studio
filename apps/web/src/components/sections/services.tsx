"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Brain,
  Code2,
  Globe,
  Layers,
  Palette,
  ShoppingBag,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { ServiceItem } from "@/types/studio";

const ICON_MAP: Record<ServiceItem["iconName"], LucideIcon> = {
  brain: Brain,
  globe: Globe,
  layers: Layers,
  palette: Palette,
  workflow: Workflow,
  "shopping-bag": ShoppingBag,
  code: Code2,
};

interface ServicesProps {
  services: ServiceItem[];
}

export function Services({ services }: ServicesProps) {
  function handleSelectService(serviceTitle: string) {
    window.dispatchEvent(
      new CustomEvent("arkaelius:prefill-contact", {
        detail: { serviceRequired: serviceTitle },
      })
    );
    const contactEl = document.getElementById("contact");
    contactEl?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section id="services" className="border-b border-border py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
              Capabilities &amp; Services
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              End-to-end engineering from concept to production.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-muted sm:text-base">
            Every engagement combines product clarity, clean code, and modern
            AI or web architecture tailored to your exact stage.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = ICON_MAP[service.iconName] ?? Code2;
            const isLeadSpan = index === 0 && services.length % 3 === 1;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
                className={`group flex flex-col justify-between rounded-2xl border border-border bg-background p-7 transition-all duration-200 hover:border-border-strong hover:bg-surface/60 ${
                  isLeadSpan ? "lg:col-span-3 lg:grid lg:grid-cols-12 lg:gap-8" : ""
                }`}
              >
                <div className={isLeadSpan ? "lg:col-span-5" : ""}>
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-accent transition-colors group-hover:border-accent/40">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                      {service.shortLabel}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-foreground">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-muted">
                    {service.description}
                  </p>
                </div>

                <div
                  className={
                    isLeadSpan
                      ? "mt-6 flex flex-col justify-between border-t border-border pt-6 lg:col-span-7 lg:mt-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
                      : "mt-6 border-t border-border pt-5"
                  }
                >
                  <ul
                    className={`space-y-2 ${
                      isLeadSpan ? "grid gap-x-6 gap-y-2 sm:grid-cols-2" : ""
                    }`}
                  >
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-5 text-muted"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => handleSelectService(service.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                    >
                      Inquire about {service.title}
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
