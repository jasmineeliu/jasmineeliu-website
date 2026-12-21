import { useCursor } from "@/components/CursorProvider";
import Image
 from "next/image";
export function HyperScheduleCard() {
  const { setCursor, resetCursor } = useCursor();

  return (
<div
  className="relative isolate w-full aspect-[2.92/2] rounded-2xl"
  onMouseEnter={() => setCursor("rotated")}
  onMouseLeave={() => resetCursor()}
>
  <Image
    src="/hyperschedule.gif"
    alt="HMC Makerspace demo gif"
    fill
    className="rounded-2xl object-cover"
  />

  <div className="absolute inset-0 z-20 rounded-2xl border border-white/30 shadow-[0_0_15px_rgba(0,0,0,0.12)] pointer-events-none" />
</div>
  );
}
