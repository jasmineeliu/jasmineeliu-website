
"use client";

import { useCursor } from "@/components/CursorProvider";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

// Pai-specific mesh gradient CSS
const CSS = `
@property --pai-mesh-1x { syntax: "<percentage>"; inherits: false; initial-value: 4.8%; }
@property --pai-mesh-1y { syntax: "<percentage>"; inherits: false; initial-value: 12.6%; }
@property --pai-mesh-2x { syntax: "<percentage>"; inherits: false; initial-value: 80.1%; }
@property --pai-mesh-2y { syntax: "<percentage>"; inherits: false; initial-value: 72.4%; }
@property --pai-mesh-3x { syntax: "<percentage>"; inherits: false; initial-value: 71.8%; }
@property --pai-mesh-3y { syntax: "<percentage>"; inherits: false; initial-value: 0.4%; }
@property --pai-mesh-4x { syntax: "<percentage>"; inherits: false; initial-value: 12%; }
@property --pai-mesh-4y { syntax: "<percentage>"; inherits: false; initial-value: 90%; }

.wensity-mesh-pai {
  background:
    radial-gradient(ellipse 50% 50% at var(--pai-mesh-4x) var(--pai-mesh-4y), #ccdbfb 0%, #ccdbfb 12.75%, #ccdbfbe4 30.2%, #ccdbfba5 47.65%, #ccdbfb5a 65.1%, #ccdbfb1b 82.55%, #ccdbfb00 100%),
    radial-gradient(ellipse 41% 41% at var(--pai-mesh-3x) var(--pai-mesh-3y), #cf37d2 0%, #cf37d2 12.75%, #cf37d2e4 30.2%, #cf37d2a5 47.65%, #cf37d25a 65.1%, #cf37d21b 82.55%, #cf37d200 100%),
    radial-gradient(ellipse 66% 66% at var(--pai-mesh-2x) var(--pai-mesh-2y), #187bcf 0%, #187bcf 8.5%, #187bcfe4 26.8%, #187bcfa5 45.1%, #187bcf5a 63.4%, #187bcf1b 81.7%, #187bcf00 100%),
    radial-gradient(ellipse 93% 93% at var(--pai-mesh-1x) var(--pai-mesh-1y), #bbcbff 0%, #bbcbff 12.75%, #bbcbffe4 30.2%, #bbcbffa5 47.65%, #bbcbff5a 65.1%, #bbcbff1b 82.55%, #bbcbff00 100%),
    #81c589;
  background-blend-mode: screen, screen, screen, screen;
  animation:
    pai-mesh-1 10s linear infinite,
    pai-mesh-2 10s linear infinite,
    pai-mesh-3 10s linear infinite,
    pai-mesh-4 10s linear infinite;
  position: relative;
  isolation: isolate;
}

.wensity-mesh-pai::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256' viewBox='0 0 256 256'%3E%3Cfilter id='n' x='0' y='0' width='100%25' height='100%25' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' seed='11' stitchTiles='stitch' result='t'/%3E%3CfeColorMatrix in='t' type='matrix' values='0.333 0.333 0.333 0 0 0.333 0.333 0.333 0 0 0.333 0.333 0.333 0 0 0.333 0.333 0.333 0 0 0 0 0 0 1'/%3E%3CfeComponentTransfer%3E%3CfeFuncR type='linear' slope='2.598' intercept='-0.799'/%3E%3CfeFuncG type='linear' slope='2.598' intercept='-0.799'/%3E%3CfeFuncB type='linear' slope='2.598' intercept='-0.799'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 256px 256px;
  mix-blend-mode: hard-light;
  opacity: 0.12;
}

@keyframes pai-mesh-1 {
  0% { --pai-mesh-1x: 7.8%; --pai-mesh-1y: 12.6%; }
  12.5% { --pai-mesh-1x: 6.921%; --pai-mesh-1y: 14.297%; }
  25% { --pai-mesh-1x: 4.8%; --pai-mesh-1y: 15%; }
  37.5% { --pai-mesh-1x: 2.679%; --pai-mesh-1y: 14.297%; }
  50% { --pai-mesh-1x: 1.8%; --pai-mesh-1y: 12.6%; }
  62.5% { --pai-mesh-1x: 2.679%; --pai-mesh-1y: 10.903%; }
  75% { --pai-mesh-1x: 4.8%; --pai-mesh-1y: 10.2%; }
  87.5% { --pai-mesh-1x: 6.921%; --pai-mesh-1y: 10.903%; }
  100% { --pai-mesh-1x: 7.8%; --pai-mesh-1y: 12.6%; }
}

@keyframes pai-mesh-2 {
  0% { --pai-mesh-2x: 77.888%; --pai-mesh-2y: 74.021%; }
  12.5% { --pai-mesh-2x: 79.969%; --pai-mesh-2y: 74.798%; }
  25% { --pai-mesh-2x: 82.126%; --pai-mesh-2y: 74.17%; }
  37.5% { --pai-mesh-2x: 83.097%; --pai-mesh-2y: 72.505%; }
  50% { --pai-mesh-2x: 82.312%; --pai-mesh-2y: 70.779%; }
  62.5% { --pai-mesh-2x: 80.231%; --pai-mesh-2y: 70.002%; }
  75% { --pai-mesh-2x: 78.074%; --pai-mesh-2y: 70.63%; }
  87.5% { --pai-mesh-2x: 77.103%; --pai-mesh-2y: 72.295%; }
  100% { --pai-mesh-2x: 77.888%; --pai-mesh-2y: 74.021%; }
}

@keyframes pai-mesh-3 {
  0% { --pai-mesh-3x: 72.062%; --pai-mesh-3y: -1.991%; }
  12.5% { --pai-mesh-3x: 74.099%; --pai-mesh-3y: -1.142%; }
  25% { --pai-mesh-3x: 74.789%; --pai-mesh-3y: 0.61%; }
  37.5% { --pai-mesh-3x: 73.728%; --pai-mesh-3y: 2.239%; }
  50% { --pai-mesh-3x: 71.538%; --pai-mesh-3y: 2.791%; }
  62.5% { --pai-mesh-3x: 69.501%; --pai-mesh-3y: 1.942%; }
  75% { --pai-mesh-3x: 68.811%; --pai-mesh-3y: 0.19%; }
  87.5% { --pai-mesh-3x: 69.872%; --pai-mesh-3y: -1.439%; }
  100% { --pai-mesh-3x: 72.062%; --pai-mesh-3y: -1.991%; }
}

@keyframes pai-mesh-4 {
  0% { --pai-mesh-4x: 13.825%; --pai-mesh-4y: 91.905%; }
  12.5% { --pai-mesh-4x: 14.974%; --pai-mesh-4y: 90.314%; }
  25% { --pai-mesh-4x: 14.381%; --pai-mesh-4y: 88.54%; }
  37.5% { --pai-mesh-4x: 12.393%; --pai-mesh-4y: 87.621%; }
  50% { --pai-mesh-4x: 10.175%; --pai-mesh-4y: 88.095%; }
  62.5% { --pai-mesh-4x: 9.026%; --pai-mesh-4y: 89.686%; }
  75% { --pai-mesh-4x: 9.619%; --pai-mesh-4y: 91.46%; }
  87.5% { --pai-mesh-4x: 11.607%; --pai-mesh-4y: 92.379%; }
  100% { --pai-mesh-4x: 13.825%; --pai-mesh-4y: 91.905%; }
}

@media (prefers-reduced-motion: reduce) {
  .wensity-mesh-pai {
    animation: none;
  }
}
`;

/** A PAI-specific mesh gradient background. */
export default function PAIMeshGradient({
  children,
  className,
  style,
}: {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <>
      <style>{CSS}</style>
      <div
        className={["wensity-mesh-pai", className]
          .filter(Boolean)
          .join(" ")}
        style={style}
      >
        {children}
      </div>
    </>
  );
}

export function PAICard() {
  const { setCursor, resetCursor } = useCursor();

  return (
    <div
      className="relative w-full aspect-[10/7] rounded-2xl overflow-hidden"
      onMouseEnter={() => setCursor("rotated")}
      onMouseLeave={resetCursor}
    >
      <PAIMeshGradient className="absolute inset-0 w-full h-full" />

      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <Image
          src="/pai-logo.png"
          alt="P-AI logo"
          width={100}
          height={100}
          className="w-1/2 h-auto object-contain"
        />
      </div>
      

      <div className="absolute inset-0 z-20 rounded-2xl border border-white/30 pointer-events-none shadow-[0_0_15px_rgba(0,0,0,0.12)]" />
    </div>
  );
}
