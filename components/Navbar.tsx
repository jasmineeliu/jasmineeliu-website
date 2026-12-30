"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCursor } from "./CursorProvider";

const navItems = [
  { href: "/", label: "work" },
  // { href: "/play", label: "play" },
  { href: "/about", label: "about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { setCursor, resetCursor } = useCursor();

  return (
    <header className="sticky top-0 z-50 w-full bg-[var(--background)]/90 backdrop-blur-sm">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center gap-6 px-6 py-6 justify-between"
      >
        <div>
          <Link
            href="/"
            onMouseEnter={() => setCursor("rotated")}
            onMouseLeave={resetCursor}
            onClick={resetCursor}
            className="text-l cursor-none"
          >
            Jasmine Liu
          </Link>
        </div>
        <div className="flex gap-6 px-6">
          {navItems.map(({ href, label }) => {
            const isActive =
              href === "/" ? pathname === "/" : pathname.startsWith(href);

            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`text-l transition-colors cursor-none ${
                  isActive
                    ? "text-neutral-900"
                    : "text-neutral-500 hover:text-neutral-900"
                }`}
                onMouseEnter={() => setCursor("rotated")}
                onMouseLeave={resetCursor}
                onClick={resetCursor}
              >
                {label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
