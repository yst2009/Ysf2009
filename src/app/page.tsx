import Hero from "@/components/Hero";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import CaseStudies from "@/components/CaseStudies";
import ProjectGrid from "@/components/ProjectGrid";
import ArchitectureMatrix from "@/components/ArchitectureMatrix";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { portfolioData } from "@/data/portfolioData";
import { SITE_URL } from "@/config/site";

const { personal, experiences, projects, certifications } = portfolioData;

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: SITE_URL,
    name: `${personal.name} — Portfolio`,
    mainEntity: {
      "@type": "Person",
      name: personal.name,
      jobTitle: "Backend Engineer",
      description: personal.summary,
      url: SITE_URL,
      email: `mailto:${personal.email}`,
      telephone: `+2${personal.phone}`,
      address: { "@type": "PostalAddress", addressCountry: "EG" },
      sameAs: [personal.github, personal.linkedin],
      knowsAbout: [
        "PostgreSQL",
        "PL/pgSQL",
        "Laravel",
        "PHP",
        "Redis",
        "Docker",
        "AWS",
        "n8n",
        "WhatsApp Cloud API",
        "Multi-tenant SaaS",
        "Event-driven architecture",
        "AI Automation",
      ],
      alumniOf: {
        "@type": "EducationalOrganization",
        name: portfolioData.education.institution,
      },
      worksFor: { "@type": "Organization", name: "Dextra-tech", url: "https://www.dextrasolutions.tech" },
    },
    hasPart: [
      ...experiences.map((e) => ({
        "@type": "CreativeWork",
        name: e.title,
        description: e.subtitle ?? e.points[0],
        dateCreated: e.period,
      })),
      ...projects.map((p) => ({
        "@type": "CreativeWork",
        name: p.title,
        description: p.description,
        url: p.githubUrl,
      })),
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    url: SITE_URL,
    name: `${personal.name} — Portfolio`,
    inLanguage: "en",
    author: { "@type": "Person", name: personal.name },
  },
  ...certifications.map((c) => ({
    "@context": "https://schema.org",
    "@type": "EducationalOccupationalCredential",
    name: c.title,
    credentialCategory: "certificate",
    recognizedBy: { "@type": "Organization", name: c.issuer },
    url: c.verifyUrl,
  })),
];

export default function Home() {
  return (
    <main className="min-h-screen bg-bg text-fg">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      {/* 1. Hero: Name, Headline, Summary, Coordinates */}
      <Hero />

      {/* 1px Hairline Divider */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="h-px bg-line" />
      </div>

      {/* 2. Experience: Botify-Agents & NileFlow AI */}
      <ExperienceTimeline />

      {/* 1px Hairline Divider */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="h-px bg-line" />
      </div>

      {/* 2b. Case Studies: Problem → System → Impact diagrams */}
      <CaseStudies />

      {/* 1px Hairline Divider */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="h-px bg-line" />
      </div>

      {/* 3. Featured Projects: 5 Exact Independent Architectures */}
      <ProjectGrid />

      {/* 1px Hairline Divider */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="h-px bg-line" />
      </div>

      {/* 4. Technical Skills Matrix: Backend, PostgreSQL/DB, Automation, DevOps, Hardware */}
      <ArchitectureMatrix />

      {/* 1px Hairline Divider */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="h-px bg-line" />
      </div>

      {/* 5. Education, Certifications & Languages */}
      <Certifications />

      {/* 1px Hairline Divider */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="h-px bg-line" />
      </div>

      {/* 6. Contact Channels */}
      <Contact />

      {/* 7. Footer */}
      <Footer />
    </main>
  );
}
