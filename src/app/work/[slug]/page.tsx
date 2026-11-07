import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import TopologyDiagram from "@/components/TopologyDiagram";
import { caseStudies, projects } from "@/data/content";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return { title: project?.title ?? "Case study" };
}

export default function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <CaseStudy params={params} />
    </Suspense>
  );
}

async function CaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  const study = caseStudies[slug];
  if (!project || !study) notFound();

  return (
    <article className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
      <Link
        href="/work"
        className="text-small font-medium text-primary underline-offset-4 hover:underline"
      >
        ← All projects
      </Link>

      <header className="mt-8">
        <p className="text-small font-semibold text-primary">
          {project.category}
        </p>
        <h1 className="mt-3 font-display text-h1 font-semibold text-ink">
          {project.title}
        </h1>
        <p className="mt-5 max-w-2xl text-lead text-body">{project.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <li
              key={t}
              className="rounded-sm border border-hairline px-2.5 py-1 text-small text-body"
            >
              {t}
            </li>
          ))}
        </ul>
      </header>

      <div className="mt-14 space-y-12">
        <section>
          <h2 className="font-display text-h3 font-semibold text-ink">
            The problem
          </h2>
          <p className="mt-3 max-w-prose leading-relaxed text-body">
            {study.problem}
          </p>
        </section>

        <section>
          <h2 className="font-display text-h3 font-semibold text-ink">
            Approach
          </h2>
          <ol className="mt-4 max-w-prose list-decimal space-y-3 pl-6 marker:font-mono marker:text-small marker:text-primary">
            {study.approach.map((step) => (
              <li key={step} className="leading-relaxed text-body">
                {step}
              </li>
            ))}
          </ol>
        </section>

        {slug === "segmented-campus-redesign" && (
          <figure className="border border-hairline bg-band p-6">
            <TopologyDiagram />
            <figcaption className="mt-4 text-small text-body">
              Target state: five zones, deny-by-default policy between them,
              identity-aware access at the edge.
            </figcaption>
          </figure>
        )}

        <section>
          <h2 className="font-display text-h3 font-semibold text-ink">Tools</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {study.tools.map((t) => (
              <li
                key={t}
                className="rounded-sm border border-hairline bg-paper px-2.5 py-1 text-small text-ink"
              >
                {t}
              </li>
            ))}
          </ul>
        </section>

        <section className="border-l-2 border-brass pl-6">
          <h2 className="font-display text-h3 font-semibold text-ink">
            Outcome
          </h2>
          <p className="mt-3 max-w-prose leading-relaxed text-body">
            {study.outcome}
          </p>
        </section>
      </div>
    </article>
  );
}
