import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="bg-architectural-grid flex min-h-screen flex-col items-center justify-center bg-background px-6 py-24 text-center">
      <div className="max-w-lg rounded-3xl border border-border bg-card p-10 shadow-sm">
        <div className="mx-auto mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-surface text-accent">
          <Compass className="h-5 w-5" aria-hidden="true" />
        </div>

        <p className="font-mono text-xs tracking-[0.24em] text-muted uppercase">
          Error 404
        </p>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Page not found
        </h1>

        <p className="mt-4 text-sm leading-6 text-muted">
          The page or project route you requested does not exist or may have
          moved. Return to the studio homepage or start a conversation with our
          team.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/#contact">Contact Studio</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
