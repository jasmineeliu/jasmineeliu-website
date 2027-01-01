import WorkSidenav from "@/components/WorkSidenav";
import ExperienceGrid from "@/components/ExperienceGrid";
import ResearchList from "@/components/ResearchList";
import FeaturedCommunities from "@/components/FeaturedCommunities";
import { otherCommunities } from "@/data/experience";
import { connectLinks } from "@/data/links";
import StaggerText from "@/components/StaggerText";

export default function WorkPage() {
  return (
    <div className="grid grid-cols-1 gap-10 md:grid-cols-[180px_1fr] md:gap-16">
      <WorkSidenav />

      <div className="flex flex-col">
        <div className="max-w-lg py-12 space-y-2">
          <h1>hello – i’m jasmine</h1>
          <p>
            i’m a software developer, creative, and life-long learner.
            currently, i’m passionate about designing intuitive software to
            create beautiful platforms that connect people.
          </p>
        </div>

        <section
          id="software"
          className="min-h-[70vh] scroll-mt-24 border-t border-neutral-300/70 py-10"
        >
          <h2 className="text-sm text-neutral-500 w-[100%] text-center">
            software
          </h2>
          <ExperienceGrid />
        </section>

        <section
          id="research"
          className="min-h-[70vh] scroll-mt-24 border-t border-neutral-300/70 py-10"
        >
          <h2 className="text-sm text-neutral-500 w-[100%] text-center">
            research
          </h2>
          <ResearchList />
        </section>

        <section
          id="communities"
          className="min-h-[70vh] scroll-mt-24 border-t border-neutral-300/70 py-10"
        >
          <h2 className="text-sm text-neutral-500 w-[100%] text-center">
            communities
          </h2>

          <FeaturedCommunities />

          <div className="pt-8">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              {otherCommunities.map((item, idx) => (
                <div key={`${item.title}-${idx}`} className="space-y-1">
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h3 className="text-sm font-medium text-neutral-900">
                      {item.title}
                    </h3>
                    <span className="shrink-0 text-xs text-neutral-400">
                      {item.duration}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-600">{item.org}</p>
                  <p className="pt-1 text-xs leading-relaxed text-neutral-500">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <div className="border-t border-neutral-300/70 pt-4 pb-2 md:hidden">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-2 text-xs ">
            <h2 className="text-sm text-neutral-500 w-[100%] text-center">
            connect
          </h2>
            <div className="flex flex-wrap items-center gap-2 sm:gap-4 opacity-70 pt-4 w-full justify-center">
              <p>jasmliu [at] hmc.edu</p>
              {connectLinks.map(({ href, label }) => (
                <StaggerText
                  key={label}
                  href={href}
                  text={label}
                  external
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
