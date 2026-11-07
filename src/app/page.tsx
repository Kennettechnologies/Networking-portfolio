import Link from "next/link";
import TopologyDiagram from "@/components/TopologyDiagram";
import { CredibilityRow, TrustRow } from "@/components/CredibilityRow";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";
import { profile, projects, skillGroups } from "@/data/content";

export default function Home() {
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      {/* Hero */}
      <section className="bg-grid">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:py-28">
          <div>
            <h1 className="font-display text-display font-semibold text-ink">
              {profile.name}
            </h1>
            <p className="mt-3 font-display text-h3 font-medium text-primary">
              {profile.role}
            </p>
            <p className="mt-6 max-w-md text-lead text-body">
              {profile.tagline}
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/work"
                className="rounded-sm bg-primary px-5 py-3 text-small font-medium text-white transition-colors hover:bg-ink"
              >
                View case studies
              </Link>
              <a
                href="/Resume_Kevin_Onyango.pdf"
                download
                className="rounded-sm border border-primary px-5 py-3 text-small font-medium text-primary transition-colors hover:bg-primary hover:text-white"
              >
                Download CV
              </a>
            </div>
          </div>
          <div className="border border-hairline bg-paper p-4">
            <TopologyDiagram />
          </div>
        </div>
      </section>

      {/* Credibility */}
      <section className="border-y border-hairline bg-band">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <CredibilityRow />
        </div>
      </section>

      {/* Trust */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <TrustRow />
      </section>

      {/* Featured work */}
      <section className="bg-band">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <SectionHeading
            title="Selected work"
            intro="A few projects that show how I actually work — design documents, sanitised assessments, and the lab where I test everything before recommending it."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <Link
            href="/work"
            className="mt-8 inline-block text-small font-medium text-primary underline-offset-4 hover:underline"
          >
            All projects and case studies →
          </Link>
        </div>
      </section>

      {/* Skills snapshot */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <SectionHeading
          title="What I work with"
          intro="Named tools and frameworks, grouped by what they actually do. No proficiency bars — the case studies are the evidence."
        />
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g) => (
            <div key={g.category}>
              <h3 className="border-b border-hairline pb-2 font-display text-sm font-semibold text-ink">
                {g.category}
              </h3>
              <ul className="mt-3 space-y-1.5">
                {g.tools.map((t) => (
                  <li key={t} className="text-small text-body">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link
          href="/skills"
          className="mt-8 inline-block text-small font-medium text-primary underline-offset-4 hover:underline"
        >
          Full skills breakdown →
        </Link>
      </section>

      {/* Closing band */}
      <section className="bg-ink">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-16 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-h2 font-semibold text-white">
              Have a network that needs defending?
            </h2>
            <p className="mt-3 max-w-lg text-body/80">
              I take on a small number of design, hardening, and assessment
              engagements each quarter.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 rounded-sm bg-white px-5 py-3 text-small font-medium text-ink transition-colors hover:bg-band"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </>
  );
}
