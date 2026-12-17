"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";

import { GitHubIcon } from "@/components/shared/icons";

import { Button } from "@/components/ui/button";
import type { ProjectItem } from "@/types/studio";

interface ProjectsProps {
  projects: ProjectItem[];
}

export function Projects({ projects }: ProjectsProps) {
  return (
    <section
      id="projects"
      className="border-b border-border bg-surface/50 py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
              Selected Work
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Products engineered for clarity and scale.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-muted sm:text-base">
            Explore how we pair minimalist interface design with modern web and
            AI engineering across healthcare, commerce, and SaaS.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-background transition-all duration-200 hover:border-border-strong hover:shadow-md"
            >
              <Link
                href={`/projects/${project.slug}`}
                className="relative block aspect-[16/10] overflow-hidden border-b border-border bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Image
                  src={project.image}
                  alt={`${project.title} interface preview`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </Link>

              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
                      {project.category}
                    </span>
                    <span className="font-mono text-[11px] text-muted">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="hover:text-accent transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-sm leading-6 text-muted">
                    {project.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-border bg-surface px-2.5 py-1 text-[11px] font-medium text-foreground"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-border pt-5">
                  <Button asChild size="sm" className="flex-1">
                    <Link href={`/projects/${project.slug}`}>
                      Case Study
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </Button>

                  {project.liveUrl && (
                    <Button asChild variant="outline" size="sm">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live demo of ${project.title}`}
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        Live
                      </a>
                    </Button>
                  )}

                  {project.githubUrl && (
                    <Button asChild variant="outline" size="sm">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View source repository for ${project.title}`}
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        Code
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
