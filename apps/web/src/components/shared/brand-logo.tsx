import Link from "next/link";

interface BrandLogoProps {
  href?: string;
  onClick?: () => void;
}

export function BrandLogo({ href = "/", onClick }: BrandLogoProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="group inline-flex items-center gap-2.5 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-md"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-strong bg-surface transition-colors group-hover:border-accent/50">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-foreground"
        >
          <path
            d="M12 3L4 20H7.5L12 10.2L16.5 20H20L12 3Z"
            fill="currentColor"
          />
          <circle cx="12" cy="17.5" r="1.75" className="fill-accent" />
        </svg>
      </span>
      <span className="flex items-baseline gap-1.5 text-[15px] tracking-tight">
        <span className="font-semibold text-foreground">ArkAelius</span>
        <span className="font-normal text-muted">Studio</span>
      </span>
    </Link>
  );
}
