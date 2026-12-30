"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface HoverVideoMediaProps {
  image: string;
  imageAlt?: string;
  video: string;
  playbackRate?: number;
  resetOnLeave?: boolean;
}

export function HoverVideoMedia({
  image,
  imageAlt = "",
  video,
  playbackRate = 1,
  resetOnLeave = true,
}: HoverVideoMediaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const target = container.closest(".group") ?? container;

    const handleEnter = () => {
      setIsHovered(true);
      const vid = videoRef.current;
      if (!vid) return;
      vid.playbackRate = playbackRate;
      vid.play()?.catch(() => {});
    };

    const handleLeave = () => {
      setIsHovered(false);
      const vid = videoRef.current;
      if (!vid) return;
      vid.pause();
      if (resetOnLeave) {
        vid.currentTime = 0;
      }
    };

    target.addEventListener("mouseenter", handleEnter);
    target.addEventListener("mouseleave", handleLeave);

    return () => {
      target.removeEventListener("mouseenter", handleEnter);
      target.removeEventListener("mouseleave", handleLeave);
    };
  }, [playbackRate, resetOnLeave]);

  return (
    <div ref={containerRef} className="relative h-full w-full overflow-hidden">
      <Image
        src={image}
        alt={imageAlt}
        fill
        sizes="(max-width: 640px) 100vw, 45vw"
        className="object-cover"
      />
      <video
        ref={videoRef}
        src={video}
        muted
        loop
        playsInline
        preload="metadata"
        onCanPlay={() => setIsReady(true)}
        onPlaying={() => setIsReady(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
          isHovered && isReady ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
