import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import SocialIcon from "@/components/SocialIcon";
import { profile } from "@/data/content";

export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <div className="grid gap-14 lg:grid-cols-[1fr_380px]">
        <div>
          <SectionHeading
            level={1}
            title="Contact"
            intro="Best for design work, hardening engagements, and the occasional interesting problem. Response time is usually under 24 hours."
          />

          <div className="max-w-prose space-y-8">
            <div>
              <h2 className="font-display text-h3 font-semibold text-ink">
                Email
              </h2>
              <a
                href={`mailto:${profile.email}`}
                className="mt-2 inline-block text-lead text-primary underline-offset-4 hover:underline"
              >
                {profile.email}
              </a>
            </div>

            <div>
              <h2 className="font-display text-h3 font-semibold text-ink">
                Phone &amp; WhatsApp
              </h2>
              <a
                href={`tel:+${profile.phoneIntl}`}
                className="mt-2 inline-block text-lead text-primary underline-offset-4 hover:underline"
              >
                {profile.phone}
              </a>
              <a
                href={`https://wa.me/${profile.phoneIntl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex w-fit items-center gap-2.5 text-body underline-offset-4 transition-colors hover:text-primary hover:underline"
              >
                <SocialIcon name="whatsapp" className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>

            <div>
              <h2 className="font-display text-h3 font-semibold text-ink">
                Elsewhere
              </h2>
              <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-3">
                {(
                  [
                    ["LinkedIn", profile.socials.linkedin, "linkedin"],
                    ["GitHub", profile.socials.github, "github"],
                    ["TryHackMe", profile.socials.tryhackme, "tryhackme"],
                    ["HackTheBox", profile.socials.hackthebox, "hackthebox"],
                  ] as const
                ).map(([label, href, icon]) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="flex items-center gap-2.5 text-body underline-offset-4 transition-colors hover:text-primary hover:underline"
                      rel="noopener noreferrer"
                    >
                      <SocialIcon name={icon} className="h-4 w-4 shrink-0" />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-h3 font-semibold text-ink">
                Availability
              </h2>
              <p className="mt-2 text-body">{profile.availability}</p>
            </div>
          </div>
        </div>

        <aside>
          <ContactForm />
        </aside>
      </div>
    </div>
  );
}
