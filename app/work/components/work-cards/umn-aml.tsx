
"use client";

import { useCursor } from "@/components/CursorProvider";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

// UMN-specific mesh gradient CSS
const CSS = `
@property --umn-aml-mesh-1x { syntax: "<percentage>"; inherits: false; initial-value: 4.8%; }
@property --umn-aml-mesh-1y { syntax: "<percentage>"; inherits: false; initial-value: 12.6%; }
@property --umn-aml-mesh-2x { syntax: "<percentage>"; inherits: false; initial-value: 80.1%; }
@property --umn-aml-mesh-2y { syntax: "<percentage>"; inherits: false; initial-value: 72.4%; }
@property --umn-aml-mesh-3x { syntax: "<percentage>"; inherits: false; initial-value: 71.8%; }
@property --umn-aml-mesh-3y { syntax: "<percentage>"; inherits: false; initial-value: 0.4%; }
@property --umn-aml-mesh-4x { syntax: "<percentage>"; inherits: false; initial-value: 12%; }
@property --umn-aml-mesh-4y { syntax: "<percentage>"; inherits: false; initial-value: 90%; }

.wensity-mesh-umn-aml {
  background:
    radial-gradient(ellipse 50% 50% at var(--umn-aml-mesh-4x) var(--umn-aml-mesh-4y), #eaba66 0%, #eaba66 12.75%, #eaba66e4 30.2%, #eaba66a5 47.65%, #eaba665a 65.1%, #eaba661b 82.55%, #eaba6600 100%),
    radial-gradient(ellipse 41% 41% at var(--umn-aml-mesh-3x) var(--umn-aml-mesh-3y), #8e4615 0%, #8e4615 12.75%, #8e4615e4 30.2%, #8e4615a5 47.65%, #8e46155a 65.1%, #8e46151b 82.55%, #8e461500 100%),
    radial-gradient(ellipse 66% 66% at var(--umn-aml-mesh-2x) var(--umn-aml-mesh-2y), #1a0a14 0%, #1a0a14 8.5%, #1a0a14e4 26.8%, #1a0a14a5 45.1%, #1a0a145a 63.4%, #1a0a141b 81.7%, #1a0a1400 100%),
    radial-gradient(ellipse 93% 93% at var(--umn-aml-mesh-1x) var(--umn-aml-mesh-1y), #ba7a5e 0%, #ba7a5e 12.75%, #ba7a5ee4 30.2%, #ba7a5ea5 47.65%, #ba7a5e5a 65.1%, #ba7a5e1b 82.55%, #ba7a5e00 100%),
    #a21a28;
  background-blend-mode: screen, screen, screen, screen;
  animation:
    umn-aml-mesh-1 9s linear infinite,
    umn-aml-mesh-2 9s linear infinite,
    umn-aml-mesh-3 9s linear infinite,
    umn-aml-mesh-4 9s linear infinite;
  position: relative;
  isolation: isolate;
}

.wensity-mesh-umn-aml::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256' viewBox='0 0 256 256'%3E%3Cfilter id='n' x='0' y='0' width='100%25' height='100%25' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' seed='11' stitchTiles='stitch' result='t'/%3E%3CfeColorMatrix in='t' type='matrix' values='0.333 0.333 0.333 0 0 0.333 0.333 0.333 0 0 0.333 0.333 0.333 0 0 0.333 0.333 0.333 0 0 0 0 0 0 1'/%3E%3CfeComponentTransfer%3E%3CfeFuncR type='linear' slope='2.598' intercept='-0.799'/%3E%3CfeFuncG type='linear' slope='2.598' intercept='-0.799'/%3E%3CfeFuncB type='linear' slope='2.598' intercept='-0.799'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 256px 256px;
  mix-blend-mode: hard-light;
  opacity: 0.12;
}

@keyframes umn-aml-mesh-1 {
  0% { --umn-aml-mesh-1x: 25.8%; --umn-aml-mesh-1y: 12.6%; }
  12.5% { --umn-aml-mesh-1x: 19.649%; --umn-aml-mesh-1y: 24.479%; }
  25% { --umn-aml-mesh-1x: 4.8%; --umn-aml-mesh-1y: 29.4%; }
  37.5% { --umn-aml-mesh-1x: -10.049%; --umn-aml-mesh-1y: 24.479%; }
  50% { --umn-aml-mesh-1x: -16.2%; --umn-aml-mesh-1y: 12.6%; }
  62.5% { --umn-aml-mesh-1x: -10.049%; --umn-aml-mesh-1y: 0.721%; }
  75% { --umn-aml-mesh-1x: 4.8%; --umn-aml-mesh-1y: -4.2%; }
  87.5% { --umn-aml-mesh-1x: 19.649%; --umn-aml-mesh-1y: 0.721%; }
  100% { --umn-aml-mesh-1x: 25.8%; --umn-aml-mesh-1y: 12.6%; }
}

@keyframes umn-aml-mesh-2 {
  0% { --umn-aml-mesh-2x: 64.615%; --umn-aml-mesh-2y: 83.748%; }
  12.5% { --umn-aml-mesh-2x: 79.181%; --umn-aml-mesh-2y: 89.184%; }
  25% { --umn-aml-mesh-2x: 94.285%; --umn-aml-mesh-2y: 84.788%; }
  37.5% { --umn-aml-mesh-2x: 101.08%; --umn-aml-mesh-2y: 73.135%; }
  50% { --umn-aml-mesh-2x: 95.585%; --umn-aml-mesh-2y: 61.052%; }
  62.5% { --umn-aml-mesh-2x: 81.019%; --umn-aml-mesh-2y: 55.616%; }
  75% { --umn-aml-mesh-2x: 65.915%; --umn-aml-mesh-2y: 60.012%; }
  87.5% { --umn-aml-mesh-2x: 59.12%; --umn-aml-mesh-2y: 71.665%; }
  100% { --umn-aml-mesh-2x: 64.615%; --umn-aml-mesh-2y: 83.748%; }
}

@keyframes umn-aml-mesh-3 {
  0% { --umn-aml-mesh-3x: 73.636%; --umn-aml-mesh-3y: -16.336%; }
  12.5% { --umn-aml-mesh-3x: 87.891%; --umn-aml-mesh-3y: -10.395%; }
  25% { --umn-aml-mesh-3x: 92.72%; --umn-aml-mesh-3y: 1.869%; }
  37.5% { --umn-aml-mesh-3x: 85.294%; --umn-aml-mesh-3y: 13.272%; }
  50% { --umn-aml-mesh-3x: 69.964%; --umn-aml-mesh-3y: 17.136%; }
  62.5% { --umn-aml-mesh-3x: 55.709%; --umn-aml-mesh-3y: 11.195%; }
  75% { --umn-aml-mesh-3x: 50.88%; --umn-aml-mesh-3y: -1.069%; }
  87.5% { --umn-aml-mesh-3x: 58.306%; --umn-aml-mesh-3y: -12.472%; }
  100% { --umn-aml-mesh-3x: 73.636%; --umn-aml-mesh-3y: -16.336%; }
}

@keyframes umn-aml-mesh-4 {
  0% { --umn-aml-mesh-4x: 24.777%; --umn-aml-mesh-4y: 103.332%; }
  12.5% { --umn-aml-mesh-4x: 32.819%; --umn-aml-mesh-4y: 92.199%; }
  25% { --umn-aml-mesh-4x: 28.665%; --umn-aml-mesh-4y: 79.778%; }
  37.5% { --umn-aml-mesh-4x: 14.749%; --umn-aml-mesh-4y: 73.345%; }
  50% { --umn-aml-mesh-4x: -0.777%; --umn-aml-mesh-4y: 76.668%; }
  62.5% { --umn-aml-mesh-4x: -8.819%; --umn-aml-mesh-4y: 87.801%; }
  75% { --umn-aml-mesh-4x: -4.665%; --umn-aml-mesh-4y: 100.222%; }
  87.5% { --umn-aml-mesh-4x: 9.251%; --umn-aml-mesh-4y: 106.655%; }
  100% { --umn-aml-mesh-4x: 24.777%; --umn-aml-mesh-4y: 103.332%; }
}

@media (prefers-reduced-motion: reduce) {
  .wensity-mesh-umn-aml {
    animation: none;
  }
}
`;

/** A UMN AML-specific mesh gradient background. */
export default function UMNAMLMeshGradient({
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
        className={["wensity-mesh-umn-aml", className]
          .filter(Boolean)
          .join(" ")}
        style={style}
      >
        {children}
      </div>
    </>
  );
}
export function UMNCard() {
  const { setCursor, resetCursor } = useCursor();

  return (
    <div
      className="relative w-full aspect-[10/5] rounded-2xl overflow-hidden"
      onMouseEnter={() => setCursor("rotated")}
      onMouseLeave={resetCursor}
    >
      <UMNAMLMeshGradient className="absolute inset-0 w-full h-full" />

      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <Image
          src="/umn.png"
          alt="UMN logo"
          width={100}
          height={100}
          className="w-1/2 h-auto object-contain"
        />
      </div>
      

      <div className="absolute inset-0 z-20 rounded-2xl border border-white/30 pointer-events-none shadow-[0_0_15px_rgba(0,0,0,0.12)]" />
    </div>
  );
}
