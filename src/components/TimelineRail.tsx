import type { TimelineEntry } from "@/data/content";

export default function TimelineRail({
  entries,
  dark = false,
}: {
  entries: TimelineEntry[];
  dark?: boolean;
}) {
  return (
    <ol className="relative border-l border-hairline pl-8">
      {entries.map((e, i) => (
        <li key={e.period + e.title} className="relative pb-10 last:pb-0">
          <span
            className={`absolute -left-[37px] top-1 flex h-6 w-6 items-center justify-center rounded-full border text-[11px] font-semibold ${
              dark
                ? "border-hairline bg-band text-ink"
                : "border-primary/40 bg-paper text-primary"
            }`}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <p
            className={`font-mono text-small ${
              dark ? "text-body" : "text-primary"
            }`}
          >
            {e.period}
          </p>
          <h3 className="mt-1 font-display text-lg font-semibold text-ink">
            {e.title}
          </h3>
          <p className="text-small font-medium text-body">{e.place}</p>
          <p className="mt-2 max-w-prose text-small leading-relaxed text-body">
            {e.detail}
          </p>
        </li>
      ))}
    </ol>
  );
}
