"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useCursor } from "@/components/CursorProvider";
import Image from "next/image";
import { useState } from "react";
import MasonryGrid from "./components/masonry-grid";
import { AppleCard } from "./components/work-cards/apple-experience";
import { MAKECard } from "./components/work-cards/make-experience";
import { HyperScheduleCard } from "./components/work-cards/hyperschedule-experience";
import { HMBLCard } from "./components/work-cards/hmbl-experience";
import { CactiCard } from "./components/work-cards/cacti-experience";
import { CTCOregonCard } from "./components/work-cards/ctc-oregon";
import { PAICard } from "./components/work-cards/p-ai";
import { UMNCard } from "./components/work-cards/umn-aml";
import { KWKCard } from "./components/work-cards/kwk";

export default function WorkPage() {
  return (
    <div className='flex w-full  justify-center'>
    <div className="w-[90%] min-h-full py-16 flex flex-col gap-8">
      <p className='italic'>"The only way to do great work is to love what you do. If you haven't found it yet, keep looking. Don't settle." ——  Steve Jobs</p>
      <MasonryGrid>
        <AppleCard />
        
        <HMBLCard />
        
        
        <PAICard />
        <KWKCard />
        <MAKECard />
        <HyperScheduleCard />
        <CactiCard />
         <CTCOregonCard />
         <UMNCard />
         
        
        
        
        
       
        
        
        
      </MasonryGrid>
    </div>
    </div>
  );
}