import SectionHeading from "@/components/SectionHeading";
import { experience } from "@/data/content";

export const metadata = { title: "Experience" };

export default function Experience() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <SectionHeading
        level={1}
        title="Experience"
        intro="Reverse-chronological. Numbers are real wherever the engagement allowed them to be published."
      />

      <ol className="relative border-l border-hairline pl-10">
        {experience.map((role, i) => (
          <li key={role.company} className="relative pb-14 last:pb-0">
            <span className="absolute -left-[45px] top-1 h-3 w-3 rounded-full border-2 border-primary bg-paper" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h2 className="font-display text-h3 font-semibold text-ink">
                {role.title}
              </h2>
              <p className="font-mono text-small text-body">{role.dates}</p>
            </div>
            <p className="mt-1 text-small font-medium text-primary">
              {role.company}
            </p>
            <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 text-body marker:text-hairline">
              {role.bullets.map((b) => (
                <li key={b} className="text-small leading-relaxed">
                  {b}
                </li>
              ))}
            </ul>
            {i === experience.length - 1 && (
              <p className="mt-6 text-small text-body">
                Earlier: network operations at a regional ISP, 2015–2018.
              </p>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
