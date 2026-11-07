import SectionHeading from "@/components/SectionHeading";
import { certifications } from "@/data/content";

export const metadata = { title: "Certifications" };

export default function Certifications() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
      <SectionHeading
        level={1}
        title="Certifications"
        intro="The names carry the weight. Credential IDs and verification links where the issuer provides them."
      />
      <ul className="divide-y divide-hairline border-y border-hairline">
        {certifications.map((c) => (
          <li
            key={c.name}
            className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-5"
          >
            <div>
              <h2 className="font-display text-lg font-semibold text-ink">
                {c.name}
              </h2>
              <p className="mt-0.5 text-small text-body">
                {c.issuer}
                {c.credentialId && (
                  <>
                    {" · "}
                    <span className="font-mono text-[13px]">
                      {c.credentialId}
                    </span>
                  </>
                )}
              </p>
            </div>
            <div className="flex items-baseline gap-6">
              <span className="font-mono text-small text-body">{c.date}</span>
              {c.verifyUrl && (
                <a
                  href={c.verifyUrl}
                  className="text-small font-medium text-primary underline-offset-4 hover:underline"
                  rel="noopener noreferrer"
                >
                  Verify
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
