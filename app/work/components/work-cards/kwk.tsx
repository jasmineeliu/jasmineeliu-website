
"use client";

import { useCursor } from "@/components/CursorProvider";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";


const CSS = `
@property --kwk-mesh-1x { syntax: "<percentage>"; inherits: false; initial-value: 4.8%; }
@property --kwk-mesh-1y { syntax: "<percentage>"; inherits: false; initial-value: 12.6%; }
@property --kwk-mesh-2x { syntax: "<percentage>"; inherits: false; initial-value: 80.1%; }
@property --kwk-mesh-2y { syntax: "<percentage>"; inherits: false; initial-value: 72.4%; }
@property --kwk-mesh-3x { syntax: "<percentage>"; inherits: false; initial-value: 71.8%; }
@property --kwk-mesh-3y { syntax: "<percentage>"; inherits: false; initial-value: 0.4%; }
@property --kwk-mesh-4x { syntax: "<percentage>"; inherits: false; initial-value: 12%; }
@property --kwk-mesh-4y { syntax: "<percentage>"; inherits: false; initial-value: 90%; }

.wensity-mesh-kwk {
  background:
    radial-gradient(ellipse 50% 50% at var(--kwk-mesh-4x) var(--kwk-mesh-4y), #0a4330 0%, #0a4330 12.75%, #0a4330e4 30.2%, #0a4330a5 47.65%, #0a43305a 65.1%, #0a43301b 82.55%, #0a433000 100%),
    radial-gradient(ellipse 41% 41% at var(--kwk-mesh-3x) var(--kwk-mesh-3y), #186e3b 0%, #186e3b 12.75%, #186e3be4 30.2%, #186e3ba5 47.65%, #186e3b5a 65.1%, #186e3b1b 82.55%, #186e3b00 100%),
    radial-gradient(ellipse 66% 66% at var(--kwk-mesh-2x) var(--kwk-mesh-2y), #28371a 0%, #28371a 8.5%, #28371ae4 26.8%, #28371aa5 45.1%, #28371a5a 63.4%, #28371a1b 81.7%, #28371a00 100%),
    radial-gradient(ellipse 93% 93% at var(--kwk-mesh-1x) var(--kwk-mesh-1y), #045315 0%, #045315 12.75%, #045315e4 30.2%, #045315a5 47.65%, #0453155a 65.1%, #0453151b 82.55%, #04531500 100%),
    #024b14;
  background-blend-mode: screen, screen, screen, screen;
  animation:
    kwk-mesh-1 9s linear infinite,
    kwk-mesh-2 9s linear infinite,
    kwk-mesh-3 9s linear infinite,
    kwk-mesh-4 9s linear infinite;
  position: relative;
  isolation: isolate;
}

.wensity-mesh-kwk::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256' viewBox='0 0 256 256'%3E%3Cfilter id='n' x='0' y='0' width='100%25' height='100%25' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' seed='11' stitchTiles='stitch' result='t'/%3E%3CfeColorMatrix in='t' type='matrix' values='0.333 0.333 0.333 0 0 0.333 0.333 0.333 0 0 0.333 0.333 0.333 0 0 0 0 0 0 1'/%3E%3CfeComponentTransfer%3E%3CfeFuncR type='linear' slope='2.598' intercept='-0.799'/%3E%3CfeFuncG type='linear' slope='2.598' intercept='-0.799'/%3E%3CfeFuncB type='linear' slope='2.598' intercept='-0.799'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 256px 256px;
  mix-blend-mode: hard-light;
  opacity: 0.12;
}

@keyframes kwk-mesh-1 {
  0% { --kwk-mesh-1x: 12.8%; --kwk-mesh-1y: 12.6%; }
  12.5% { --kwk-mesh-1x: 10.457%; --kwk-mesh-1y: 17.125%; }
  25% { --kwk-mesh-1x: 4.8%; --kwk-mesh-1y: 19%; }
  37.5% { --kwk-mesh-1x: -0.857%; --kwk-mesh-1y: 17.125%; }
  50% { --kwk-mesh-1x: -3.2%; --kwk-mesh-1y: 12.6%; }
  62.5% { --kwk-mesh-1x: -0.857%; --kwk-mesh-1y: 8.075%; }
  75% { --kwk-mesh-1x: 4.8%; --kwk-mesh-1y: 6.2%; }
  87.5% { --kwk-mesh-1x: 10.457%; --kwk-mesh-1y: 8.075%; }
  100% { --kwk-mesh-1x: 12.8%; --kwk-mesh-1y: 12.6%; }
}

@keyframes kwk-mesh-2 {
  0% { --kwk-mesh-2x: 74.201%; --kwk-mesh-2y: 76.723%; }
  12.5% { --kwk-mesh-2x: 79.75%; --kwk-mesh-2y: 78.794%; }
  25% { --kwk-mesh-2x: 85.504%; --kwk-mesh-2y: 77.119%; }
  37.5% { --kwk-mesh-2x: 88.092%; --kwk-mesh-2y: 72.68%; }
  50% { --kwk-mesh-2x: 85.999%; --kwk-mesh-2y: 68.077%; }
  62.5% { --kwk-mesh-2x: 80.45%; --kwk-mesh-2y: 66.006%; }
  75% { --kwk-mesh-2x: 74.696%; --kwk-mesh-2y: 67.681%; }
  87.5% { --kwk-mesh-2x: 72.108%; --kwk-mesh-2y: 72.12%; }
  100% { --kwk-mesh-2x: 74.201%; --kwk-mesh-2y: 76.723%; }
}

@keyframes kwk-mesh-3 {
  0% { --kwk-mesh-3x: 72.499%; --kwk-mesh-3y: -5.975%; }
  12.5% { --kwk-mesh-3x: 77.93%; --kwk-mesh-3y: -3.713%; }
  25% { --kwk-mesh-3x: 79.769%; --kwk-mesh-3y: 0.959%; }
  37.5% { --kwk-mesh-3x: 76.941%; --kwk-mesh-3y: 5.304%; }
  50% { --kwk-mesh-3x: 71.101%; --kwk-mesh-3y: 6.775%; }
  62.5% { --kwk-mesh-3x: 65.67%; --kwk-mesh-3y: 4.513%; }
  75% { --kwk-mesh-3x: 63.831%; --kwk-mesh-3y: -0.159%; }
  87.5% { --kwk-mesh-3x: 66.659%; --kwk-mesh-3y: -4.504%; }
  100% { --kwk-mesh-3x: 72.499%; --kwk-mesh-3y: -5.975%; }
}

@keyframes kwk-mesh-4 {
  0% { --kwk-mesh-4x: 16.868%; --kwk-mesh-4y: 95.079%; }
  12.5% { --kwk-mesh-4x: 19.931%; --kwk-mesh-4y: 90.838%; }
  25% { --kwk-mesh-4x: 18.349%; --kwk-mesh-4y: 86.106%; }
  37.5% { --kwk-mesh-4x: 13.047%; --kwk-mesh-4y: 83.655%; }
  50% { --kwk-mesh-4x: 7.132%; --kwk-mesh-4y: 84.921%; }
  62.5% { --kwk-mesh-4x: 4.069%; --kwk-mesh-4y: 89.162%; }
  75% { --kwk-mesh-4x: 5.651%; --kwk-mesh-4y: 93.894%; }
  87.5% { --kwk-mesh-4x: 10.953%; --kwk-mesh-4y: 96.345%; }
  100% { --kwk-mesh-4x: 16.868%; --kwk-mesh-4y: 95.079%; }
}

@media (prefers-reduced-motion: reduce) {
  .wensity-mesh-kwk {
    animation: none;
  }
}
`;

/** A KWK-specific mesh gradient background. */
export default function KWKMeshGradient({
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
        className={["wensity-mesh-kwk", className]
          .filter(Boolean)
          .join(" ")}
        style={style}
      >
        {children}
      </div>
    </>
  );
}

export function KWKCard() {
  const { setCursor, resetCursor } = useCursor();

  return (
    <div
      className="relative w-full aspect-[10/6] rounded-2xl overflow-hidden"
      onMouseEnter={() => setCursor("rotated")}
      onMouseLeave={resetCursor}
    >
      <KWKMeshGradient className="absolute inset-0 w-full h-full" />

      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <Image
          src="/kwk.avif"
          alt="Kode With Klossy logo"
          width={100}
          height={100}
          className="w-1/2 h-auto object-contain"
        />
      </div>
      

      <div className="absolute inset-0 z-20 rounded-2xl border border-white/30 pointer-events-none shadow-[0_0_15px_rgba(0,0,0,0.12)]" />
    </div>
  );
}
