"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useCursor } from "@/components/CursorProvider";
import Image from "next/image";
import { useState } from "react";
import MeshGradient from "./appleTabComponent";

export default function WorkPage() {
  const { setCursor, resetCursor } = useCursor();

  const figMap = [
    {
      key: "crafting",
      title: "crafting",
      subtitle: "crafts: software and other creations",
      experience: [
        {
          title: "Apple Ads Engineering",
          subtitle: "Building beautiful advertising experiences",
          role: "Front-End Engineer",
        },
        {
          title: "Harvey Mudd Makerspace",
          subtitle: "Powering a better web experience for makers",
          role: "Software Engineer",
        },
        {
          title: "Code the Change",
          subtitle: "Creating technology for social good",
          role: "Software Engineer",
        },
        {
          title: "Project-AI",
          subtitle: "Making every playlist a little smarter",
          role: "Front-End Engineer",
        },
        {
          title: "Kode with Klossy",
          subtitle:
            "Doing everything: Swift apps, AI-powered websites, winning scholarships",
          role: "Scholar",
        },
        {
          title: "Girls Who Code",
          subtitle: "Leaping into webdev; classic HTML CSS web pages",
          role: "Scholar",
        },
      ],
    },
    {
      key: "wondering",
      title: "wondering",
      subtitle: "wonders: research and data",
      experience: [
        {
          title: "Human Movement Biomechanics Lab in Engineering",
          role: "Harvey Mudd",
          subtitle: "How can we reduce ACL injuries using cueing?",
        },
        {
          title: "Applied Motion Lab",
          role: "University of Minnesota",
          subtitle:
            "How do humans of all ages reach for targets? What can we do with this?",
        },
        {
          title: "CACTI Lab",
          role: "Harvey Mudd",
          subtitle: "How is LA public transit tackling proposed climate goals?",
        },
        {
          title: "Global Birth Rate Data Analysis",
          role: "1st Place, HMC Datathon",
          subtitle: "What is really causing global birth rate declines?",
        },
      ],
    },
    {
      key: "growing",
      title: "growing",
      subtitle: "growth: my communities and my people",
      experience: [
        {
          title: "Society of Women Engineers",
          role: "President",
          subtitle: "Creating and supporting opportunities for women on campus",
        },
        {
          title: "Asian Pacific Islander Sponsor Program at Mudd",
          role: "Mentor",
          subtitle: "Eating food, yapping, and supporting my API-fam",
        },
        {
          title: "Notion",
          role: "Campus Leader",
          subtitle: "Powering one of my favorite products!",
        },
        {
          title: "Harvey Mudd College",
          role: "Teaching Assistant",
          subtitle:
            "Data Structures and Programming & Intro to Computer Science",
        },
      ],
    },
  ];

  const underlineVariants = {
    rest: {
      scaleX: 0,
      opacity: 0,
    },
    hover: {
      scaleX: 1,
      opacity: 1,
    },
    selected: {
      scaleX: 1,
      opacity: 1,
    },
  };

  const [selectedFig, setSelectedFig] = useState("none");
  const currentFig = figMap.find((fig) => fig.key === selectedFig);
  return (
    <>
      
      <MeshGradient>
        <div className='w-1600 h-9'>

        </div>
        </MeshGradient>
    </>
  );
}
