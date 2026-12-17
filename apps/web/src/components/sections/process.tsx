"use client";

import { motion } from "framer-motion";
import { processSteps } from "@/data/process";

export function Process() {
  return (
    <section id="process" className="border-b border-border py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
              Delivery Process
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Six structured phases from discovery to launch.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-muted sm:text-base">
            Every engagement follows a clear, repeatable cadence so there are
            no surprises in scope, quality, or handover.
          </p>
        </div>

        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, index) => (
            <motion.li
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-7 transition-colors hover:border-border-strong"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold tracking-[0.18em] text-accent">
                    PHASE {step.number}
                  </span>
                  <span
                    className="h-2 w-2 rounded-full bg-border-strong"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
                  {step.title}
                </h3>

                <p className="mt-1.5 text-xs font-medium text-foreground/80">
                  {step.summary}
                </p>

                <p className="mt-3 text-sm leading-6 text-muted">
                  {step.description}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
