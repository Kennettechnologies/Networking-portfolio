import SectionHeading from "@/components/SectionHeading";
import { skillGroups } from "@/data/content";

export const metadata = { title: "Skills & Expertise" };

export default function Skills() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <SectionHeading
        level={1}
        title="Skills & expertise"
        intro="Grouped by discipline, listed by name. No percentage bars — a tool only belongs here if I have used it on real infrastructure or in the lab long enough to recommend it honestly."
      />
      <div className="grid gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g) => (
          <section key={g.category} className="bg-paper p-6">
            <h2 className="font-display text-sm font-semibold text-ink">
              {g.category}
            </h2>
            <ul className="mt-4 space-y-2">
              {g.tools.map((t) => (
                <li key={t} className="text-small text-body">
                  {t}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
