import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Providers } from "@/providers/providers";
import "./globals.css";

const siteUrl = "https://arkaelius-studio-web.vercel.app";

export const metadata: Metadata = {
  title: {
    default: "ArkAelius Studio | Build the Future with AI",
    template: "%s | ArkAelius Studio",
  },
  description:
    "ArkAelius Studio is an AI and software engineering studio crafting intelligent systems, full-stack web platforms, SaaS products, and workflow automation.",
  keywords: [
    "ArkAelius Studio",
    "AI Development",
    "Full-Stack Web Development",
    "SaaS Development",
    "UI/UX Design",
    "Workflow Automation",
    "E-commerce Development",
    "Custom Software Solutions",
    "Next.js",
    "TypeScript",
  ],
  authors: [{ name: "ArkAelius Studio", url: siteUrl }],
  creator: "ArkAelius Studio",
  publisher: "ArkAelius Studio",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "ArkAelius Studio — Build the Future with AI",
    description:
      "AI and software engineering studio building production-grade web platforms, SaaS products, and intelligent automation.",
    url: siteUrl,
    siteName: "ArkAelius Studio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/projects/dashboard.png",
        width: 1200,
        height: 630,
        alt: "ArkAelius Studio — Build the Future with AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ArkAelius Studio — Build the Future with AI",
    description:
      "AI and software engineering studio building production-grade web platforms, SaaS products, and intelligent automation.",
    images: ["/projects/dashboard.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
        >
          Skip to main content
        </a>
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
