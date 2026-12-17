"use client";

import { motion } from "framer-motion";
import { Compass, Cpu, Layers, ShieldCheck } from "lucide-react";

const DIFFERENTIATORS = [
  {
    icon: Cpu,
    title: "AI With Engineering Discipline",
    description:
      "We integrate language models and automation where they create measurable leverage—backed by validation, structured outputs, and predictable fallbacks.",
  },
  {
    icon: Layers,
    title: "Design & Code Under One Roof",
    description:
      "Instead of disconnected handoffs between agencies and contractors, our interface designers and full-stack engineers build from a single system.",
  },
  {
    icon: ShieldCheck,
    title: "Clean, Maintainable Architecture",
    description:
      "Type-safe TypeScript, server-rendered Next.js pages, modular APIs, and clear documentation so your team owns a codebase it can confidently grow.",
  },
  {
    icon: Compass,
    title: "Direct Founder Involvement",
    description:
      "You collaborate directly with the builders shipping your product—clear communication, honest timelines, and milestone accountability.",
  },
] as const;

export function About() {
  return (
    <section id="about" className="border-b border-border py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Studio Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
              About ArkAelius Studio
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              An independent studio built for modern digital products.
            </h2>
            <p className="mt-5 text-base leading-7 text-muted">
              ArkAelius Studio is an AI and software technology agency focused on
              turning ambitious product ideas into fast, dependable web
              applications, SaaS platforms, and intelligent internal systems.
            </p>
            <p className="mt-4 text-base leading-7 text-muted">
              We work closely with startups and growing businesses that value
              thoughtful interface craft, clean engineering fundamentals, and
              pragmatic execution over bloated retainers or cookie-cutter
              templates.
            </p>
          </motion.div>

          {/* Right column: Mission & Vision */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-7"
            >
              <div>
                <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
                  Our Mission
                </p>
                <h3 className="mt-3 text-xl font-semibold text-foreground">
                  Make applied AI and great software accessible to lean teams.
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">
                  Help founders and operators launch reliable, high-craft digital
                  products and automated workflows without the overhead of large
                  traditional consultancies.
                </p>
              </div>
              <div className="mt-6 border-t border-border pt-4 font-mono text-xs text-muted">
                01 / Practical Execution
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-7"
            >
              <div>
                <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
                  Our Vision
                </p>
                <h3 className="mt-3 text-xl font-semibold text-foreground">
                  Software that feels effortless to use and built to last.
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">
                  Establish a studio standard where minimalist design, strong
                  engineering security, and intelligent automation work together
                  seamlessly in every release.
                </p>
              </div>
              <div className="mt-6 border-t border-border pt-4 font-mono text-xs text-muted">
                02 / Enduring Quality
              </div>
            </motion.div>
          </div>
        </div>

        {/* What makes us different */}
        <div className="mt-16 border-t border-border pt-14">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-muted uppercase">
                What Makes Us Different
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                Built on clarity, speed, and ownership.
              </h3>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DIFFERENTIATORS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="rounded-2xl border border-border bg-background p-6 transition-colors hover:border-border-strong"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-accent">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <h4 className="mt-5 text-base font-semibold text-foreground">
                    {item.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-6 text-muted">
                    {item.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
