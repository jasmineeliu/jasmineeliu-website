"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { researchExperience } from "@/data/experience";

export default function ResearchList() {
  return (
    <div className="mt-8 flex flex-col">
      {researchExperience.map((item, idx) => (
        <motion.div
          key={`${item.title}-${idx}`}
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.6,
            ease: [0.215, 0.61, 0.355, 1],
          }}
          className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 py-6 first:pt-0 last:pb-0 sm:gap-x-5 sm:gap-y-1"
        >
          <div className="relative h-16 w-16 shrink-0 self-center overflow-hidden rounded-[5px] bg-[#eae5de] sm:col-start-1 sm:row-span-2 sm:h-32 sm:w-32">
            {item.image ? (
              <Image
                src={item.image}
                alt={item.imageAlt ?? item.title}
                fill
                sizes="(max-width: 640px) 64px, 128px"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-[11px] text-neutral-400">
                photo
              </div>
            )}
          </div>

          <div className="min-w-0 space-y-0.5 self-center sm:col-start-2 sm:row-start-1 sm:self-end sm:space-y-1">
            <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <h3 className="text-sm sm:text-l font-medium text-neutral-900">
                {item.title}
              </h3>
              <span className="hidden sm:block shrink-0 text-xs sm:text-sm text-neutral-400">
                {item.duration}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-neutral-600">
              Advisor: {item.advisor}
            </p>
          </div>

          <p className="col-span-2 pt-1 text-xs leading-relaxed text-neutral-500 sm:col-span-1 sm:col-start-2 sm:row-start-2 sm:self-start sm:text-sm">
            {item.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
