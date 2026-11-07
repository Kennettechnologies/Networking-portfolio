import SectionHeading from "@/components/SectionHeading";
import { labNotes } from "@/data/content";

export const metadata = { title: "Lab Notes" };

export default function LabNotes() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
      <SectionHeading
        level={1}
        title="Lab notes"
        intro="Short technical write-ups — detection engineering, network builds, and the defensive lessons underneath."
      />
      <ul className="divide-y divide-hairline border-y border-hairline">
        {labNotes.map((n) => (
          <li key={n.slug} className="py-6">
            <p className="font-mono text-small text-body">{n.date}</p>
            <h2 className="mt-1 font-display text-h3 font-semibold text-ink">
              {n.title}
            </h2>
            <p className="mt-2 max-w-prose text-small leading-relaxed text-body">
              {n.excerpt}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
