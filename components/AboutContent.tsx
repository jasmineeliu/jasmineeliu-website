"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import StaggerText from "@/components/StaggerText";
import Cat from "@/components/cat";
import { connectLinks } from "@/data/links";
import { useCursor } from "@/components/CursorProvider";

export default function AboutContent() {
  const { setCursor, resetCursor } = useCursor();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  const showImageCursor = (src: string, alt: string, caption: string) => {
    setCursor(
      "image",
      <div className="relative flex h-24 w-32 flex-col items-center justify-center gap-1.5">
        <div className="relative h-[95%] w-[95%]">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="128px"
            className="object-cover"
            unoptimized
          />
        </div>
        <p className="text-[10px] leading-none text-white">{caption}</p>
      </div>,
    );
  };

  return (
    <section className="space-y-8 py-10">
      <div className="flex min-h-[45vh] items-center justify-center">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,300px)_1fr] md:gap-18">
          <div className="space-y-2">
            <div
              className="relative aspect-[3/2] w-full overflow-hidden rounded-[5px] bg-[#eae5de] md:aspect-[4/5]"
              onMouseEnter={() =>
                setCursor(
                  "text",
                  <p className="text-[10px] text-white italic">me!</p>,
                )
              }
              onMouseLeave={resetCursor}
            >
              <Image
                src="/jasmine_liu.jpg"
                alt="Jasmine Liu"
                fill
                sizes="(max-width: 768px) 100vw, 300px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="max-w-[620px] space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: -5 }}
              whileInView={{ opacity: 1, y: 0, transition: { duration: 0.75 } }}
              viewport={{ once: true }}
              className="text-xl font-medium text-neutral-900"
            >
              hello – i’m jasmine
            </motion.h1>

            <div className="space-y-4 text-sm leading-relaxed text-neutral-600">
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.75, delay: 0.1 },
                }}
                viewport={{ once: true }}
              >
                <span>
                  I’m a software developer, creative, and life-long learner.
                  Born and raised in LA, I’m currently studying Computer Science
                  + Math with a concentration in Art at{" "}
                </span>
                <Link
                  href="https://www.hmc.edu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() =>
                    showImageCursor(
                      "/hmc.jpg",
                      "photo of harvey mudd",
                      "go mudders!",
                    )
                  }
                  onMouseLeave={resetCursor}
                  onClick={resetCursor}
                  className="text-[#4361E9] underline"
                >
                  Harvey Mudd College
                </Link>
                <span>
                  . This past summer, I was creating delightful advertising
                  experiences at{" "}
                </span>
                <Link
                  href="https://ads.apple.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() =>
                    showImageCursor(
                      "/apple.gif",
                      "gif of apple logo",
                      "swe @ apple ads :)",
                    )
                  }
                  onMouseLeave={resetCursor}
                  onClick={resetCursor}
                  className="text-[#4361E9] underline"
                >
                  Apple
                </Link>
                <span> in Austin, TX.</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -5 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.75, delay: 0.2 },
                }}
                viewport={{ once: true }}
              >
                <span>
                  I love getting fixated on a problem and finding elegant
                  solutions. As an artist and a technologist, I strive to build
                  intuitive tools that draw people in. I’m obsessed with humans
                  – from{" "}
                </span>
                <Link
                  href="https://pages.hmc.edu/msinopoli/index.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() =>
                    showImageCursor(
                      "/skeletal.gif",
                      "gif of skeletons running",
                      "researching movement",
                    )
                  }
                  onMouseLeave={resetCursor}
                  onClick={resetCursor}
                  className="text-[#4361E9] underline"
                >
                  the way they move
                </Link>
                <span>
                  {" "}
                  to how they think. Most of all, I hope to improve the world we
                  live in with the technology I create.
                </span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: -5 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.75, delay: 0.3 },
                }}
                viewport={{ once: true }}
              >
                When I’m not coding, I’m crafting, eating my way through
                wherever I’m located, and exploring the outdoors.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: -5 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.75, delay: 0.4 },
                }}
                viewport={{ once: true }}
                className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-2"
              >
                <span>Connect with me</span>
                <p className="hidden select-none lg:block">/</p>
                <div className="flex flex-wrap items-center gap-2 sm:gap-4 opacity-70">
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
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center pt-4">
        <Cat />
      </div>
    </section>
  );
}
