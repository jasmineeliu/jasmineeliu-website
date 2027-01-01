"use client";

import Image from "next/image";
import { featuredCommunities } from "@/data/experience";
import { useCursor } from "@/components/CursorProvider";

export default function FeaturedCommunities() {
  const { setCursor, resetCursor } = useCursor();

  return (
    <div className="mt-10 flex flex-col gap-16">
      {featuredCommunities.map((item, idx) => {
        const reverse = idx % 2 === 1;

        return (
          <div
            key={`${item.org}-${idx}`}
            className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]"
          >
            <div className={`space-y-1.5 ${reverse ? "md:order-2" : ""}`}>
              <p className="text-xs text-neutral-400">{item.duration}</p>
              <h3 className="text-base font-medium text-neutral-900">
                {item.title}
              </h3>
              <p className="text-sm text-neutral-600">{item.org}</p>
              <p className="pt-1.5 text-xs sm:text-sm leading-relaxed text-neutral-500">
                {item.description}
              </p>
            </div>

            <div
              className={`grid aspect-[4/3] grid-cols-2 grid-rows-2 gap-2.5 ${
                reverse ? "md:order-1" : ""
              }`}
            >
              {item.photos.slice(0, 3).map((photo, photoIdx) => (
                <div
                  key={`${item.org}-photo-${photoIdx}`}
                  className={`relative overflow-hidden rounded-[5px] bg-[#eae5de] ${
                    photoIdx === 0 ? "row-span-2" : ""
                  }`}
                >
                  {photo.src ? (
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 50vw, 28vw"
                      className="object-cover transition-transform duration-300 hover:scale-[1.02]"
                      onMouseEnter={() => {
                        if (!photo.hoverDesc) return;
                        setCursor(
                          "text",
                          <p className="text-[10px] leading-tight text-white italic">
                            {photo.hoverDesc}
                          </p>
                        );
                      }}
                      onMouseLeave={resetCursor}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[11px] text-neutral-400">
                      photo
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
