import { useCursor } from "@/components/CursorProvider";
import Image from "next/image";
export function CTCOregonCard() {
  const { setCursor, resetCursor } = useCursor();

  return (
    <div
      className="w-full text-center aspect-[16/8.9] rounded-2xl overflow-clip relative"
      onMouseEnter={() => {
        setCursor("rotated");
      }}
      onMouseLeave={() => {
        resetCursor();
      }}
    >
      <Image
        src={"/ctc-oregon.gif"}
        alt="HMC Makerspace demo gif"
        fill={true}
        className="object-cover"
      />
      <div className="absolute inset-0 z-20 rounded-2xl border border-white/30 shadow-[0_0_15px_rgba(0,0,0,0.12)] pointer-events-none" />
    </div>
  );
}
