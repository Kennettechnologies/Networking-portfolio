"use client";

import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/data/content";

export default function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const study = project.slug;

  return (
    <article className="flex flex-col border border-hairline bg-paper">
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <p className="text-small font-semibold text-primary">{project.category}</p>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="text-small font-medium text-primary underline-offset-4 hover:underline"
          >
            {open ? "Hide summary" : "Summary"}
          </button>
        </div>
        <h3 className="mt-3 font-display text-xl font-semibold text-ink">
          {project.title}
        </h3>
        {open && (
          <div className="mt-3">
            <p className="text-small leading-relaxed text-body">
              {project.summary}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <li
                  key={t}
                  className="rounded-sm border border-hairline px-2 py-0.5 text-[11px] text-body"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="mt-auto border-t border-hairline px-6 py-4">
        <Link
          href={`/work/${study}`}
          className="text-small font-medium text-primary underline-offset-4 hover:underline"
        >
          Read case study →
        </Link>
      </div>
    </article>
  );
}
