"use client";

import { motion } from "framer-motion";
import ExperienceCard from "@/components/ExperienceCard";
import { softwareExperience } from "@/data/experience";

const rows = Array.from(
  { length: Math.ceil(softwareExperience.length / 2) },
  (_, i) => softwareExperience.slice(i * 2, i * 2 + 2)
);

export default function ExperienceGrid() {
  return (
    <div className="mt-8 flex flex-col gap-12">
      {rows.map((row, rowIdx) => (
        <motion.div
          key={`row-${rowIdx}`}
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.6,
            ease: [0.215, 0.61, 0.355, 1],
          }}
          className="grid grid-cols-1 gap-12 sm:grid-cols-2"
        >
          {row.map((item, idx) => (
            <ExperienceCard
              key={`${item.title}-${rowIdx * 2 + idx}`}
              {...item}
            />
          ))}
        </motion.div>
      ))}
    </div>
  );
}
