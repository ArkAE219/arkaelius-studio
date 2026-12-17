import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Projects } from "@/components/sections/projects";
import { Process } from "@/components/sections/process";
import { Pricing } from "@/components/sections/pricing";
import { Team } from "@/components/sections/team";
import { FAQ } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { STUDIO_CONTACT } from "@/data/seed";
import { getPricingTiers, getProjects, getServices } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [services, projects, pricing] = await Promise.all([
    getServices(),
    getProjects(),
    getPricingTiers(),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: STUDIO_CONTACT.brand,
    url: STUDIO_CONTACT.website,
    email: STUDIO_CONTACT.email,
    description:
      "AI and software engineering studio building websites, SaaS platforms, and intelligent automation.",
    sameAs: [STUDIO_CONTACT.github],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Services services={services} />
        <Projects projects={projects} />
        <Process />
        <Pricing tiers={pricing} />
        <Team />
        <FAQ />
        <Contact services={services} />
      </main>

      <Footer />
    </>
  );
}
