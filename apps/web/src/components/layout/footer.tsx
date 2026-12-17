import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

import { GitHubIcon } from "@/components/shared/icons";

import { BrandLogo } from "@/components/shared/brand-logo";
import { navigation } from "@/data/navigation";
import { DEFAULT_SERVICES, STUDIO_CONTACT } from "@/data/seed";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-4">
            <BrandLogo href="/" />
            <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
              {STUDIO_CONTACT.tagline}. Independent AI and software engineering
              studio building modern web platforms, SaaS products, and
              intelligent automation.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={STUDIO_CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ArkAelius Studio GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-muted transition-colors hover:border-border-strong hover:text-foreground"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                aria-label="Email ArkAelius Studio"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-muted transition-colors hover:border-border-strong hover:text-foreground"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-xs tracking-[0.16em] text-foreground uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services column */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs tracking-[0.16em] text-foreground uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {DEFAULT_SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href="/#services"
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Portal column */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs tracking-[0.16em] text-foreground uppercase">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li>
                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  className="transition-colors hover:text-foreground"
                >
                  {STUDIO_CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_CONTACT.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
                >
                  arkaelius-studio-web.vercel.app
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-border-strong"
                >
                  Studio Admin
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-xs text-muted sm:flex-row sm:items-center">
          <p>© {year} ArkAelius Studio. All rights reserved.</p>
          <p className="font-mono">Build the Future with AI</p>
        </div>
      </div>
    </footer>
  );
}
