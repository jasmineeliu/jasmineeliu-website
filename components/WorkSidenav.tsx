"use client";

import { useEffect, useState } from "react";
import StaggerText from "@/components/StaggerText";
import { useCursor } from "@/components/CursorProvider";
import { connectLinks } from "@/data/links";

const sections = [
  { id: "software", label: "software" },
  { id: "research", label: "research" },
  { id: "communities", label: "communities" },
] as const;

export default function WorkSidenav() {
  const [activeId, setActiveId] = useState<string>(sections[0].id);
  const { setCursor, resetCursor } = useCursor();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-10% 0px -60% 0px",
        threshold: 0,
      },
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    setActiveId(id);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <aside className="hidden md:sticky md:top-24 md:block md:self-start">
      <div className="flex flex-col gap-6 md:gap-8">
        <div className="space-y-2.5">
          <p className="text-xs text-neutral-400">navigation</p>
          <nav
            aria-label="Work sections"
            className="flex flex-row flex-wrap gap-x-6 gap-y-2 md:flex-col md:gap-2.5"
          >
            {sections.map(({ id, label }) => {
              const isActive = activeId === id;

              return (
                <a
                  key={id}
                  href={`#${id}`}
                  onMouseEnter={() => setCursor("rotated")}
                  onMouseLeave={resetCursor}
                  onClick={(e) => handleClick(e, id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`text-sm transition-colors cursor-none ${
                    isActive
                      ? "text-neutral-900"
                      : "text-neutral-500 hover:text-neutral-900"
                  }`}
                >{label}</a>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2.5 md:border-t md:border-neutral-300/70 md:pt-6">
          <p className="text-xs text-neutral-400">connect</p>
         
          <nav
            aria-label="Connect links"
            className="flex flex-row flex-wrap gap-x-6 gap-y-2 md:flex-col md:gap-2.5"
          >
            <div> <span className="text-sm text-neutral-500">jasmliu </span>{" "}
          <span className="text-sm text-neutral-500 select-none">[at] </span>{" "}
          <span className="text-sm text-neutral-500"> hmc.edu </span></div>
            {connectLinks.map(({ href, label }) => (
              <StaggerText
                key={label}
                href={href}
                text={label}
                external
                className="text-sm text-neutral-500 transition-colors hover:text-neutral-900"
                suffix={
                  <span
                    aria-hidden="true"
                    className="text-[11px] text-neutral-400"
                  >
                    ↗
                  </span>
                }
              />
            ))}
          </nav>
        </div>
      </div>
    </aside>
  );
}
