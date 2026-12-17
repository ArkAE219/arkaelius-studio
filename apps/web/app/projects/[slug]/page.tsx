import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink } from "lucide-react";

import { GitHubIcon } from "@/components/shared/icons";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { getProjectBySlug, getProjects } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function generateMetadata(context: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await context.params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} | ArkAelius Studio`,
      description: project.description,
      images: [{ url: project.image, alt: project.title }],
    },
  };
}

export default async function ProjectDetailPage(context: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await context.params;
  const [project, allProjects] = await Promise.all([
    getProjectBySlug(slug),
    getProjects(),
  ]);

  if (!project) {
    notFound();
  }

  const otherProjects = allProjects
    .filter((item) => item.slug !== project.slug)
    .slice(0, 2);

  return (
    <>
      <Navbar />

      <main id="main-content" className="pt-24 pb-20 lg:pt-32">
        <div className="mx-auto max-w-5xl px-6">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Projects
            </Link>
          </nav>

          {/* Header */}
          <header>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-border-strong bg-surface px-3 py-1 font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
                {project.category}
              </span>
              <span className="font-mono text-xs text-muted">
                {project.year}
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {project.title}
            </h1>

            <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">
              {project.tagline}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button asChild size="default">
                <Link href="/#contact">
                  Build Something Similar
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>

              {project.liveUrl && (
                <Button asChild variant="outline" size="default">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Live Demo
                  </a>
                </Button>
              )}

              {project.githubUrl && (
                <Button asChild variant="outline" size="default">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    Source Repository
                  </a>
                </Button>
              )}
            </div>
          </header>

          {/* Showcase Image */}
          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
            <Image
              src={project.image}
              alt={`${project.title} full showcase`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
          </div>

          {/* Overview & Tech */}
          <section className="mt-12 grid gap-8 border-b border-border pb-12 md:grid-cols-12">
            <div className="md:col-span-8">
              <h2 className="text-xl font-semibold text-foreground">Overview</h2>
              <p className="mt-3 text-base leading-7 text-muted">
                {project.description}
              </p>
            </div>

            <div className="md:col-span-4">
              <h2 className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
                Technology Stack
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Challenge, Solution, Architecture */}
          <section className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-border bg-surface p-6">
              <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                01 / Challenge
              </p>
              <p className="mt-3 text-sm leading-6 text-foreground">
                {project.challenge}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6">
              <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                02 / Solution
              </p>
              <p className="mt-3 text-sm leading-6 text-foreground">
                {project.solution}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6">
              <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                03 / Architecture
              </p>
              <p className="mt-3 text-sm leading-6 text-foreground">
                {project.architecture}
              </p>
            </div>
          </section>

          {/* Key Deliverables */}
          <section className="mt-12 rounded-2xl border border-border bg-background p-7">
            <h2 className="text-lg font-semibold text-foreground">
              Key Deliverables
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {project.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-muted"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Related Projects */}
          {otherProjects.length > 0 && (
            <section className="mt-16 border-t border-border pt-12">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-foreground">
                  More Projects
                </h2>
                <Link
                  href="/#projects"
                  className="text-sm font-medium text-accent hover:underline"
                >
                  View all work
                </Link>
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {otherProjects.map((item) => (
                  <Link
                    key={item.id}
                    href={`/projects/${item.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-border-strong"
                  >
                    <div>
                      <p className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
                        {item.category}
                      </p>
                      <h3 className="mt-1 text-base font-semibold text-foreground group-hover:text-accent transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-muted">
                        {item.tagline}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
