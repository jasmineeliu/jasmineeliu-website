"use client";

import type { AriaAttributes, MouseEventHandler, ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useCursor } from "@/components/CursorProvider";

const MotionLink = motion.create(Link);

interface StaggerTextProps {
  text: string;
  href?: string;
  className?: string;
  underline?: boolean;
  external?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  "aria-current"?: AriaAttributes["aria-current"];
  suffix?: ReactNode;
}

export default function StaggerText({
  text,
  href,
  className = "",
  underline = false,
  external = false,
  onClick,
  "aria-current": ariaCurrent,
  suffix,
}: StaggerTextProps) {
  const { setCursor, resetCursor } = useCursor();
  const letters = text.split("");
  const underlineClass = underline ? "underline" : "";

  const content = (
    <>
      <span className="relative inline-block overflow-hidden whitespace-nowrap align-bottom cursor-none">
        <span className="block">
          {letters.map((l, i) => (
            <motion.span
              className={`inline-block ${underlineClass}`}
              key={i}
              variants={{
                initial: { y: 0 },
                hovered: {
                  y: "-100%",
                  transition: {
                    duration: 0.3,
                    ease: [0.33, 1, 0.68, 1],
                    delay: i * 0.01,
                  },
                },
              }}
            >
              {l === " " ? "\u00A0" : l}
            </motion.span>
          ))}
        </span>

        <span aria-hidden="true" className="absolute inset-0 block">
          {letters.map((l, i) => (
            <motion.span
              className={`inline-block ${underlineClass}`}
              key={i}
              variants={{
                initial: { y: "100%" },
                hovered: {
                  y: 0,
                  transition: {
                    duration: 0.3,
                    ease: [0.33, 1, 0.68, 1],
                    delay: i * 0.01,
                  },
                },
              }}
            >
              {l === " " ? "\u00A0" : l}
            </motion.span>
          ))}
        </span>
      </span>
      {suffix}
    </>
  );

  const sharedClassName = `inline-flex items-center gap-1 whitespace-nowrap ${className}`;

  if (href && !external && href.startsWith("/")) {
    return (
      <MotionLink
        href={href}
        initial="initial"
        whileHover="hovered"
        onMouseEnter={() => setCursor("rotated")}
        onMouseLeave={resetCursor}
        onClick={(e) => {
          resetCursor();
          onClick?.(e);
        }}
        aria-current={ariaCurrent}
        className={sharedClassName}
      >
        {content}
      </MotionLink>
    );
  }

  return (
    <motion.a
      href={href}
      initial="initial"
      whileHover="hovered"
      onMouseEnter={() => setCursor("rotated")}
      onMouseLeave={resetCursor}
      onClick={(e) => {
        resetCursor();
        onClick?.(e);
      }}
      aria-current={ariaCurrent}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={sharedClassName}
    >
      {content}
    </motion.a>
  );
}
