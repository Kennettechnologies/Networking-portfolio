import { stats, trustMarks } from "@/data/content";

export function CredibilityRow() {
  return (
    <dl className="grid grid-cols-2 gap-px border border-hairline bg-hairline sm:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="bg-paper px-5 py-6">
          <dd className="font-display text-3xl font-semibold text-ink">
            {s.value}
          </dd>
          <dt className="mt-2 block text-small text-body">{s.label}</dt>
        </div>
      ))}
    </dl>
  );
}

export function TrustRow() {
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
      {trustMarks.map((mark) => (
        <span
          key={mark}
          className="font-display text-sm font-medium tracking-wide text-body/70"
        >
          {mark}
        </span>
      ))}
    </div>
  );
}
