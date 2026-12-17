"use client";

import { motion } from "framer-motion";
import { teamMembers } from "@/data/team";

export function Team() {
  return (
    <section id="team" className="border-b border-border py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
              Leadership &amp; Team
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Led directly by builders and operators.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-muted sm:text-base">
            Every ArkAelius Studio engagement is guided hands-on by our
            founding leadership team from kickoff through release.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {teamMembers.map((member, index) => (
            <motion.article
              key={member.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-7 transition-colors hover:border-border-strong"
            >
              <div>
                <div className="flex items-center gap-4">
                  <div
                    aria-hidden="true"
                    className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-border-strong bg-background font-mono text-sm font-semibold tracking-wider text-foreground"
                  >
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-foreground">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-accent">
                      {member.role}
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-6 text-muted">
                  {member.focus}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
