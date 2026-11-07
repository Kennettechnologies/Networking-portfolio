"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";

const links = [
  ["About", "/about"],
  ["Skills", "/skills"],
  ["Experience", "/experience"],
  ["Work", "/work"],
  ["Certifications", "/certifications"],
  ["Contact", "/contact"],
];

export default function NavLinks() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(
    null,
  );

  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const active = nav.querySelector<HTMLElement>('[aria-current="page"]');
    if (active) {
      setIndicator({ left: active.offsetLeft, width: active.offsetWidth });
    } else {
      setIndicator(null);
    }
  }, [pathname]);

  return (
    <nav ref={navRef} aria-label="Primary" className="relative hidden h-full items-center gap-7 md:flex">
      {links.map(([label, href]) => {
        const active =
          pathname === href || (href !== "/" && pathname.startsWith(href));
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`text-small font-medium transition-colors ${
              active ? "text-ink" : "text-body hover:text-ink"
            }`}
          >
            {label}
          </Link>
        );
      })}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 h-px bg-primary transition-all duration-300 ease-out"
        style={{
          left: indicator?.left ?? 0,
          width: indicator?.width ?? 0,
          opacity: indicator ? 1 : 0,
        }}
      />
    </nav>
  );
}
