"use client";

import { useCursor } from "@/components/CursorProvider";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

// HMBL-specific mesh gradient CSS
const CSS = `
@property --hmbl-mesh-1x { syntax: "<percentage>"; inherits: false; initial-value: 4.8%; }
@property --hmbl-mesh-1y { syntax: "<percentage>"; inherits: false; initial-value: 12.6%; }
@property --hmbl-mesh-2x { syntax: "<percentage>"; inherits: false; initial-value: 80.1%; }
@property --hmbl-mesh-2y { syntax: "<percentage>"; inherits: false; initial-value: 72.4%; }
@property --hmbl-mesh-3x { syntax: "<percentage>"; inherits: false; initial-value: 71.8%; }
@property --hmbl-mesh-3y { syntax: "<percentage>"; inherits: false; initial-value: 0.4%; }
@property --hmbl-mesh-4x { syntax: "<percentage>"; inherits: false; initial-value: 12%; }
@property --hmbl-mesh-4y { syntax: "<percentage>"; inherits: false; initial-value: 90%; }

.wensity-mesh-hmbl {
  background:
    radial-gradient(ellipse 50% 50% at var(--hmbl-mesh-4x) var(--hmbl-mesh-4y), #eed7ba 0%, #eed7ba 12.75%, #eed7bae4 30.2%, #eed7baa5 47.65%, #eed7ba5a 65.1%, #eed7ba1b 82.55%, #eed7ba00 100%),
    radial-gradient(ellipse 41% 41% at var(--hmbl-mesh-3x) var(--hmbl-mesh-3y), #fce9da 0%, #fce9da 12.75%, #fce9dae4 30.2%, #fce9daa5 47.65%, #fce9da5a 65.1%, #fce9da1b 82.55%, #fce9da00 100%),
    radial-gradient(ellipse 66% 66% at var(--hmbl-mesh-2x) var(--hmbl-mesh-2y), #c34b4b 0%, #c34b4b 8.5%, #c34b4be4 26.8%, #c34b4ba5 45.1%, #c34b4b5a 63.4%, #c34b4b1b 81.7%, #c34b4b00 100%),
    radial-gradient(ellipse 93% 93% at var(--hmbl-mesh-1x) var(--hmbl-mesh-1y), #e8cb64 0%, #e8cb64 12.75%, #e8cb64e4 30.2%, #e8cb64a5 47.65%, #e8cb645a 65.1%, #e8cb641b 82.55%, #e8cb6400 100%),
    #ffc880;
  background-blend-mode: screen, screen, screen, screen;
  animation: hmbl-mesh-1 10s linear infinite, hmbl-mesh-2 10s linear infinite, hmbl-mesh-3 10s linear infinite, hmbl-mesh-4 10s linear infinite;
  position: relative;
  isolation: isolate;
}

.wensity-mesh-hmbl::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256' viewBox='0 0 256 256'%3E%3Cfilter id='n' x='0' y='0' width='100%25' height='100%25' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' seed='11' stitchTiles='stitch' result='t'/%3E%3CfeColorMatrix in='t' type='matrix' values='0.333 0.333 0.333 0 0 0.333 0.333 0.333 0 0 0.333 0.333 0.333 0 0 0.333 0.333 0.333 0 0 0 0 0 0 1'/%3E%3CfeComponentTransfer%3E%3CfeFuncR type='linear' slope='2.598' intercept='-0.799'/%3E%3CfeFuncG type='linear' slope='2.598' intercept='-0.799'/%3E%3CfeFuncB type='linear' slope='2.598' intercept='-0.799'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 256px 256px;
  mix-blend-mode: hard-light;
  opacity: 0.12;
}

@keyframes hmbl-mesh-1 {
  0% { --hmbl-mesh-1x: 7.8%; --hmbl-mesh-1y: 12.6%; }
  12.5% { --hmbl-mesh-1x: 6.921%; --hmbl-mesh-1y: 14.297%; }
  25% { --hmbl-mesh-1x: 4.8%; --hmbl-mesh-1y: 15%; }
  37.5% { --hmbl-mesh-1x: 2.679%; --hmbl-mesh-1y: 14.297%; }
  50% { --hmbl-mesh-1x: 1.8%; --hmbl-mesh-1y: 12.6%; }
  62.5% { --hmbl-mesh-1x: 2.679%; --hmbl-mesh-1y: 10.903%; }
  75% { --hmbl-mesh-1x: 4.8%; --hmbl-mesh-1y: 10.2%; }
  87.5% { --hmbl-mesh-1x: 6.921%; --hmbl-mesh-1y: 10.903%; }
  100% { --hmbl-mesh-1x: 7.8%; --hmbl-mesh-1y: 12.6%; }
}

@keyframes hmbl-mesh-2 {
  0% { --hmbl-mesh-2x: 77.888%; --hmbl-mesh-2y: 74.021%; }
  12.5% { --hmbl-mesh-2x: 79.969%; --hmbl-mesh-2y: 74.798%; }
  25% { --hmbl-mesh-2x: 82.126%; --hmbl-mesh-2y: 74.17%; }
  37.5% { --hmbl-mesh-2x: 83.097%; --hmbl-mesh-2y: 72.505%; }
  50% { --hmbl-mesh-2x: 82.312%; --hmbl-mesh-2y: 70.779%; }
  62.5% { --hmbl-mesh-2x: 80.231%; --hmbl-mesh-2y: 70.002%; }
  75% { --hmbl-mesh-2x: 78.074%; --hmbl-mesh-2y: 70.63%; }
  87.5% { --hmbl-mesh-2x: 77.103%; --hmbl-mesh-2y: 72.295%; }
  100% { --hmbl-mesh-2x: 77.888%; --hmbl-mesh-2y: 74.021%; }
}

@keyframes hmbl-mesh-3 {
  0% { --hmbl-mesh-3x: 72.062%; --hmbl-mesh-3y: -1.991%; }
  12.5% { --hmbl-mesh-3x: 74.099%; --hmbl-mesh-3y: -1.142%; }
  25% { --hmbl-mesh-3x: 74.789%; --hmbl-mesh-3y: 0.61%; }
  37.5% { --hmbl-mesh-3x: 73.728%; --hmbl-mesh-3y: 2.239%; }
  50% { --hmbl-mesh-3x: 71.538%; --hmbl-mesh-3y: 2.791%; }
  62.5% { --hmbl-mesh-3x: 69.501%; --hmbl-mesh-3y: 1.942%; }
  75% { --hmbl-mesh-3x: 68.811%; --hmbl-mesh-3y: 0.19%; }
  87.5% { --hmbl-mesh-3x: 69.872%; --hmbl-mesh-3y: -1.439%; }
  100% { --hmbl-mesh-3x: 72.062%; --hmbl-mesh-3y: -1.991%; }
}

@keyframes hmbl-mesh-4 {
  0% { --hmbl-mesh-4x: 13.825%; --hmbl-mesh-4y: 91.905%; }
  12.5% { --hmbl-mesh-4x: 14.974%; --hmbl-mesh-4y: 90.314%; }
  25% { --hmbl-mesh-4x: 14.381%; --hmbl-mesh-4y: 88.54%; }
  37.5% { --hmbl-mesh-4x: 12.393%; --hmbl-mesh-4y: 87.621%; }
  50% { --hmbl-mesh-4x: 10.175%; --hmbl-mesh-4y: 88.095%; }
  62.5% { --hmbl-mesh-4x: 9.026%; --hmbl-mesh-4y: 89.686%; }
  75% { --hmbl-mesh-4x: 9.619%; --hmbl-mesh-4y: 91.46%; }
  87.5% { --hmbl-mesh-4x: 11.607%; --hmbl-mesh-4y: 92.379%; }
  100% { --hmbl-mesh-4x: 13.825%; --hmbl-mesh-4y: 91.905%; }
}

@media (prefers-reduced-motion: reduce) {
  .wensity-mesh-hmbl {
    animation: none;
  }
}
`;

function MeshGradient({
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
        className={["wensity-mesh-hmbl", className].filter(Boolean).join(" ")}
        style={style}
      >
        {children}
      </div>
    </>
  );
}
export function CactiCard() {
  const { setCursor, resetCursor } = useCursor();

  return (
    <div
      className="relative w-full aspect-[16/8] rounded-2xl overflow-hidden"
      onMouseEnter={() => setCursor("rotated")}
      onMouseLeave={resetCursor}
    >
      <MeshGradient className="absolute inset-0 w-full h-full" />

      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <Image
          src="/cacti-lab.png"
          alt="Apple logo"
          width={100}
          height={100}
          className="w-1/2 h-auto object-contain opacity-90"
        />
      </div>

      <div className="absolute inset-0 z-20 rounded-2xl border border-white/30 pointer-events-none shadow-[0_0_15px_rgba(0,0,0,0.12)]" />
    </div>
  );
}
