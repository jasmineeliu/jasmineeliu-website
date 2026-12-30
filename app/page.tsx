import Image from "next/image";
import WorkSidenav from "@/components/WorkSidenav";
import ExperienceCard from "@/components/ExperienceCard";
import FeaturedCommunities from "@/components/FeaturedCommunities";
import {
  softwareExperience,
  researchExperience,
  otherCommunities,
} from "@/data/experience";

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
          <div className="mt-8 grid grid-cols-1 gap-12 sm:grid-cols-2">
            {softwareExperience.map((item, idx) => (
              <ExperienceCard key={`${item.title}-${idx}`} {...item} />
            ))}
          </div>
        </section>

        <section
          id="research"
          className="min-h-[70vh] scroll-mt-24 border-t border-neutral-300/70 py-10"
        >
          <h2 className="text-sm text-neutral-500 w-[100%] text-center">
            research
          </h2>
          <div className="mt-8 flex flex-col">
            {researchExperience.map((item, idx) => (
              <div
                key={`${item.title}-${idx}`}
                className="flex items-center gap-5 py-6 first:pt-0 last:pb-0"
              >
                <div className="relative hidden sm:block shrink-0 overflow-hidden rounded-[5px] bg-[#eae5de] sm:h-32 sm:w-32">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.imageAlt ?? item.title}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[11px] text-neutral-400">
                      photo
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h3 className="text-l font-medium text-neutral-900">
                      {item.title}
                    </h3>
                    <span className="shrink-0 text-sm text-neutral-400">
                      {item.duration}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-600">
                    Advisor: {item.advisor}
                  </p>
                  <p className="pt-1 text-sm leading-relaxed text-neutral-500">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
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
      </div>
    </div>
  );
}
