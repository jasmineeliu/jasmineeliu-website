"use client";

import { usePathname } from "next/navigation";
import StaggerText from "@/components/StaggerText";

const navItems = [
  { href: "/", label: "work" },
  // { href: "/play", label: "play" },
  { href: "/about", label: "about" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="w-full">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center gap-6 px-6 py-6 justify-between"
      >
        <div>
          <a href="/" className="text-l">Jasmine Liu</a>
        </div>
        <div className="flex gap-6 px-6">
          {navItems.map(({ href, label }) => {
            const isActive =
              href === "/" ? pathname === "/" : pathname.startsWith(href);

            return (
              <a
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`text-l transition-colors ${
                  isActive
                    ? "text-neutral-900"
                    : "text-neutral-500 hover:text-neutral-900"
                }`}
              >{label}</a>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
