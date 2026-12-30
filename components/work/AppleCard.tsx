
"use client";

import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

// Apple-specific mesh gradient CSS
const CSS = `
@property --apple-mesh-1x { syntax: "<percentage>"; inherits: false; initial-value: 4.8%; }
@property --apple-mesh-1y { syntax: "<percentage>"; inherits: false; initial-value: 12.6%; }
@property --apple-mesh-2x { syntax: "<percentage>"; inherits: false; initial-value: 80.1%; }
@property --apple-mesh-2y { syntax: "<percentage>"; inherits: false; initial-value: 72.4%; }
@property --apple-mesh-3x { syntax: "<percentage>"; inherits: false; initial-value: 71.8%; }
@property --apple-mesh-3y { syntax: "<percentage>"; inherits: false; initial-value: 0.4%; }
@property --apple-mesh-4x { syntax: "<percentage>"; inherits: false; initial-value: 12%; }
@property --apple-mesh-4y { syntax: "<percentage>"; inherits: false; initial-value: 90%; }

.wensity-mesh-apple {
  background:
    radial-gradient(ellipse 50% 50% at var(--apple-mesh-4x) var(--apple-mesh-4y), #70aee1 0%, #70aee1 12.75%, #70aee1e4 30.2%, #70aee1a5 47.65%, #70aee15a 65.1%, #70aee11b 82.55%, #70aee100 100%),
    radial-gradient(ellipse 60% 60% at var(--apple-mesh-3x) var(--apple-mesh-3y), #c1e4ff 0%, #c1e4ff 12.75%, #c1e4ffe4 30.2%, #c1e4ffa5 47.65%, #c1e4ff5a 65.1%, #c1e4ff1b 82.55%, #c1e4ff00 100%),
    radial-gradient(ellipse 66% 66% at var(--apple-mesh-2x) var(--apple-mesh-2y), #8da5dd 0%, #8da5dd 12.75%, #8da5dde4 30.2%, #8da5dda5 47.65%, #8da5dd5a 65.1%, #8da5dd1b 82.55%, #8da5dd00 100%),
    radial-gradient(ellipse 85% 85% at var(--apple-mesh-1x) var(--apple-mesh-1y), #dfb9e4 0%, #dfb9e4 12.75%, #dfb9e4e4 30.2%, #dfb9e4a5 47.65%, #dfb9e45a 65.1%, #dfb9e41b 82.55%, #dfb9e400 100%),
    #9294b9;
  background-blend-mode: screen, screen, screen, screen;
  animation: apple-mesh-1 4s linear infinite, apple-mesh-2 4s linear infinite, apple-mesh-3 4s linear infinite, apple-mesh-4 4s linear infinite;
  animation-play-state: paused;
  opacity: 0;
  transition: opacity 0.45s ease;
  isolation: isolate;
}

.group:hover .wensity-mesh-apple,
.apple-card:hover .wensity-mesh-apple {
  opacity: 1;
  animation-play-state: running;
}

.wensity-mesh-apple::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256' viewBox='0 0 256 256'%3E%3Cfilter id='n' x='0' y='0' width='100%25' height='100%25' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' seed='11' stitchTiles='stitch' result='t'/%3E%3CfeColorMatrix in='t' type='matrix' values='0.333 0.333 0.333 0 0 0.333 0.333 0.333 0 0 0.333 0.333 0.333 0 0 0 0 0 0 1'/%3E%3CfeComponentTransfer%3E%3CfeFuncR type='linear' slope='2.598' intercept='-0.799'/%3E%3CfeFuncG type='linear' slope='2.598' intercept='-0.799'/%3E%3CfeFuncB type='linear' slope='2.598' intercept='-0.799'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 256px 256px;
  mix-blend-mode: hard-light;
  opacity: 0.12;
}

@keyframes apple-mesh-1 {
  0% { --apple-mesh-1x: 16%; --apple-mesh-1y: 12%; }
  12.5% { --apple-mesh-1x: 13.071%; --apple-mesh-1y: 17.657%; }
  25% { --apple-mesh-1x: 6%; --apple-mesh-1y: 20%; }
  37.5% { --apple-mesh-1x: -1.071%; --apple-mesh-1y: 17.657%; }
  50% { --apple-mesh-1x: -4%; --apple-mesh-1y: 12%; }
  62.5% { --apple-mesh-1x: -1.071%; --apple-mesh-1y: 6.343%; }
  75% { --apple-mesh-1x: 6%; --apple-mesh-1y: 4%; }
  87.5% { --apple-mesh-1x: 13.071%; --apple-mesh-1y: 6.343%; }
  100% { --apple-mesh-1x: 16%; --apple-mesh-1y: 12%; }
}

@keyframes apple-mesh-2 {
  0% { --apple-mesh-2x: 86.026%; --apple-mesh-2y: 24.704%; }
  12.5% { --apple-mesh-2x: 92.962%; --apple-mesh-2y: 27.292%; }
  25% { --apple-mesh-2x: 100.155%; --apple-mesh-2y: 25.199%; }
  37.5% { --apple-mesh-2x: 103.39%; --apple-mesh-2y: 19.65%; }
  50% { --apple-mesh-2x: 100.774%; --apple-mesh-2y: 13.896%; }
  62.5% { --apple-mesh-2x: 93.838%; --apple-mesh-2y: 11.308%; }
  75% { --apple-mesh-2x: 86.645%; --apple-mesh-2y: 13.401%; }
  87.5% { --apple-mesh-2x: 83.41%; --apple-mesh-2y: 18.95%; }
  100% { --apple-mesh-2x: 86.026%; --apple-mesh-2y: 24.704%; }
}

@keyframes apple-mesh-3 {
  0% { --apple-mesh-3x: 72.174%; --apple-mesh-3y: 56.131%; }
  12.5% { --apple-mesh-3x: 78.962%; --apple-mesh-3y: 58.959%; }
  25% { --apple-mesh-3x: 81.262%; --apple-mesh-3y: 64.799%; }
  37.5% { --apple-mesh-3x: 77.726%; --apple-mesh-3y: 70.23%; }
  50% { --apple-mesh-3x: 70.426%; --apple-mesh-3y: 72.069%; }
  62.5% { --apple-mesh-3x: 63.638%; --apple-mesh-3y: 69.241%; }
  75% { --apple-mesh-3x: 61.338%; --apple-mesh-3y: 63.401%; }
  87.5% { --apple-mesh-3x: 64.874%; --apple-mesh-3y: 57.97%; }
  100% { --apple-mesh-3x: 72.174%; --apple-mesh-3y: 56.131%; }
}

@keyframes apple-mesh-4 {
  0% { --apple-mesh-4x: 18.084%; --apple-mesh-4y: 96.349%; }
  12.5% { --apple-mesh-4x: 21.914%; --apple-mesh-4y: 91.047%; }
  25% { --apple-mesh-4x: 19.936%; --apple-mesh-4y: 85.132%; }
  37.5% { --apple-mesh-4x: 13.309%; --apple-mesh-4y: 82.069%; }
  50% { --apple-mesh-4x: 5.916%; --apple-mesh-4y: 83.651%; }
  62.5% { --apple-mesh-4x: 2.086%; --apple-mesh-4y: 88.953%; }
  75% { --apple-mesh-4x: 4.064%; --apple-mesh-4y: 94.868%; }
  87.5% { --apple-mesh-4x: 10.691%; --apple-mesh-4y: 97.931%; }
  100% { --apple-mesh-4x: 18.084%; --apple-mesh-4y: 96.349%; }
}

@media (prefers-reduced-motion: reduce) {
  .wensity-mesh-apple {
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
        className={["wensity-mesh-apple", className]
          .filter(Boolean)
          .join(" ")}
        style={style}
      >
        {children}
      </div>
    </>
  );
}

export function AppleCard() {

  return (
    <div
      className="apple-card relative h-full w-full bg-[#eae5de] overflow-hidden"

    >
      <MeshGradient className="absolute inset-0 w-full h-full" />

      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <Image
          src="/applelogo.webp"
          alt="Apple logo"
          width={100}
          height={100}
          className="w-1/6 h-auto object-contain invert opacity-75 transition-[filter,opacity] duration-500 group-hover:invert-0 group-hover:opacity-80"
        />
      </div>
      

      <div className="absolute inset-0 z-20  pointer-events-none shadow-[0_0_15px_rgba(0,0,0,0.12)]" />
      
    </div>
  );
}