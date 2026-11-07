import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import TimelineRail from "@/components/TimelineRail";
import { careerTimeline, profile } from "@/data/content";

export const metadata = { title: "About" };

export default function About() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
        <div>
          <SectionHeading
            level={1}
            title="About"
            intro="I came up through network operations and stayed because security kept pulling me deeper into how things actually break."
          />

          <div className="max-w-prose space-y-5 text-body">
            <p>
              I started in a NOC watching packets and learning that most
              outages are configuration problems wearing a hardware costume.
              The security work followed naturally — you cannot defend a
              network you do not understand, and I have spent the last decade
              learning both sides.
            </p>
            <p>
              Today I design and harden infrastructure for clients: segmentation
              that actually segments, VPN estates that are not legacy
              always-on access, and detection stacks that tell an analyst
              something useful instead of just making noise.
            </p>
          </div>

          <div className="mt-12 max-w-prose">
            <h2 className="font-display text-h3 font-semibold text-ink">
              How I think about security
            </h2>
            <div className="mt-4 space-y-4 text-body">
              <p>
                Assume breach. Perimeter defenses slow attackers down; they do
                not stop a determined one. So I design for the day the edge
                fails: segmentation limits blast radius, identity-aware access
                limits what stolen credentials can reach, and logging is good
                enough that an incident can be reconstructed after the fact.
              </p>
              <p>
                Defense in depth is not a poster — it is the boring discipline
                of making every layer independently useful, so no single
                failure is fatal.
              </p>
            </div>
          </div>
        </div>

        <aside>
          <div className="border border-hairline bg-band p-6">
            <div className="relative aspect-[4/5] overflow-hidden border border-hairline bg-band">
              <Image
                src="/profile.png"
                alt={`Portrait of ${profile.name}`}
                fill
                sizes="(max-width: 1024px) 100vw, 320px"
                className="object-cover"
                priority
              />
            </div>
            <p className="mt-4 font-display text-lg font-semibold text-ink">
              {profile.name}
            </p>
            <p className="text-small text-body">{profile.role}</p>
            <p className="mt-2 text-small text-body">{profile.location}</p>
          </div>
        </aside>
      </div>

      {/* Career timeline */}
      <div className="mt-20 max-w-3xl">
        <h2 className="font-display text-h2 font-semibold text-ink">
          The long way round
        </h2>
        <p className="mt-3 max-w-prose text-body">
          Ten years, four roles, one direction of travel: from keeping networks
          running to keeping them defended.
        </p>
        <div className="mt-10">
          <TimelineRail entries={careerTimeline} />
        </div>
      </div>

      {/* Personal */}
      <div className="mt-20 max-w-3xl border-t border-hairline pt-12">
        <h2 className="font-display text-h2 font-semibold text-ink">
          Off the clock
        </h2>
        <div className="mt-6 max-w-prose space-y-4 text-body">
          <p>
            I keep a home lab that is less a hobby and more a proving ground —
            if I recommend a tool to a client, it has already survived a month
            of abuse in my own environment first.
          </p>
          <p>
            I write up CTF challenges with an eye on the defensive lesson, not
            just the flag. I mentor early-career engineers through cert paths.
            And I still read packet captures for fun, which says something
            about me that no résumé bullet can.
          </p>
        </div>
      </div>
    </div>
  );
}
