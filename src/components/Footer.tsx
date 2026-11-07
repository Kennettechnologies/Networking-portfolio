import Link from "next/link";
import SocialIcon from "@/components/SocialIcon";
import { profile } from "@/data/content";
import { Monogram } from "@/components/SiteNav";

export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-band">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex items-center gap-2.5 text-ink">
              <Monogram className="h-6 w-6" />
              <span className="font-display text-base font-semibold">
                {profile.name}
              </span>
            </div>
            <p className="mt-3 max-w-xs text-small text-body">
              {profile.role} — {profile.location}
            </p>
          </div>

          <div className="flex flex-col gap-10 sm:flex-row sm:gap-16">
            <nav aria-label="Footer">
              <p className="text-small font-semibold text-ink">Site</p>
              <ul className="mt-3 grid grid-cols-3 gap-x-8 gap-y-2.5 text-small">
                {(
                  [
                    ["Home", "/", false],
                    ["About", "/about", false],
                    ["Skills", "/skills", false],
                    ["Experience", "/experience", false],
                    ["Work", "/work", false],
                    ["Certifications", "/certifications", false],
                    ["Lab notes", "/lab-notes", false],
                    ["Contact", "/contact", false],
                    ["Resume (PDF)", "/Resume_Kevin_Onyango.pdf", true],
                  ] as const
                ).map(([label, href, external]) => (
                  <li key={href}>
                    {external ? (
                      <a
                        href={href}
                        className="text-body underline-offset-4 hover:text-primary hover:underline"
                      >
                        {label}
                      </a>
                    ) : (
                      <Link
                        href={href}
                        className="text-body underline-offset-4 hover:text-primary hover:underline"
                      >
                        {label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="text-small font-semibold text-ink">Elsewhere</p>
              <ul className="mt-3 grid grid-cols-2 gap-x-8 gap-y-2.5 text-small">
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
                      className="flex items-center gap-2.5 text-body underline-offset-4 hover:text-primary hover:underline"
                      rel="noopener noreferrer"
                    >
                      <SocialIcon name={icon} className="h-3.5 w-3.5 shrink-0" />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-small text-body">
            © 2026 {profile.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
