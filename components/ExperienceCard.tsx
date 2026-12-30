import type { ReactNode } from "react";
import Image from "next/image";
import { HoverVideoMedia } from "@/components/work/HoverVideoMedia";

export interface ExperienceItem {
  title: string;
  subheading: string;
  image?: string;
  imageAlt?: string;
  video?: string;
  media?: ReactNode;
  tags: string[];
  href?: string;
}

export default function ExperienceCard({
  title,
  subheading,
  image,
  imageAlt,
  video,
  media,
  tags,
  href,
}: ExperienceItem) {
  return (
    <div className="flex h-full flex-col overflow-hidden ">
      <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-[5px]">
        {media ? (
          media
        ) : image && video ? (
          <HoverVideoMedia
            image={image}
            imageAlt={imageAlt ?? title}
            video={video}
          />
        ) : image ? (
          <Image
            src={image}
            alt={imageAlt ?? title}
            fill
            sizes="(max-width: 640px) 100vw, 45vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-neutral-400">
            photo
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 py-4 ">
        <div className="space-y-1">
          <div className="flex justify-between">
            <h3 className="text-sm font-medium text-neutral-900">{title}</h3>
            <div>
              {tags.length > 0 && (
                <ul
                  className="mt-auto flex flex-wrap gap-1.5"
                  aria-label="Tags"
                >
                  {tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-[5px] bg-[#E7E3DE] px-2.5 py-0.5 text-[11px] text-neutral-700"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          

          <p className="text-xs leading-relaxed text-neutral-500">
            {subheading}
          </p>
        </div>
      </div>
    </div>
  );
}
