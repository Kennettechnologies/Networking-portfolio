import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/content";

export const metadata = { title: "Work & Case Studies" };

export default function Work() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <SectionHeading
        level={1}
        title="Projects & case studies"
        intro="Each case study follows the same shape: the problem as it actually was, the approach I took, the tools that did the work, and what changed afterwards. Client details are sanitised; the engineering is not."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </div>
  );
}
