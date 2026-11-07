"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  ["About", "/about"],
  ["Skills", "/skills"],
  ["Experience", "/experience"],
  ["Work", "/work"],
  ["Certifications", "/certifications"],
  ["Contact", "/contact"],
];

export default function MobileNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Primary mobile"
      className="flex gap-5 overflow-x-auto border-t border-hairline px-5 py-2 md:hidden"
    >
      {links.map(([label, href]) => {
        const active =
          pathname === href || (href !== "/" && pathname.startsWith(href));
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`whitespace-nowrap text-small font-medium ${
              active
                ? "border-b-2 border-primary text-ink"
                : "text-body"
            }`}
          >
            {label}
          </Link>
        );
      })}
      <a
        href="/Resume_Kevin_Onyango.pdf"
        download
        className="ml-auto whitespace-nowrap rounded-sm bg-primary px-3 py-1 text-small font-medium text-white"
      >
        Download CV
      </a>
    </nav>
  );
}
