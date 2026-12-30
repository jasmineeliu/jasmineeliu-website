import type { ExperienceItem } from "@/components/ExperienceCard";
import { AppleCard } from "@/components/work/AppleCard";
export const softwareExperience: ExperienceItem[] = [
  {
    title: "Apple Inc. ",
    subheading: "Building beautiful advertising experiences",
    // image: "/your-photo.jpg",
    // imageAlt: "description of photo",
    media: <AppleCard />,
    tags: ["Internship", "Frontend"],
  },
  {
    title: "Harvey Mudd Makerspace",
    subheading: "Powering a better web experience for 1200+ makers across the Claremont Colleges",
    image: "/make_cover.png",
    // imageAlt: "description of photo",
    video: "/make_recording.mp4",
    tags: ["Full Stack", "Community"],
    href: "https://make.hmc.edu/",
  },
  {
    title: "Hyperschedule",
    subheading: "Course scheduling for 8,000+ Claremont Colleges students and faculty",
    image: "/hyperschedule_cover.png",
    // imageAlt: "description of photo",
    video: "/hyperschedule_recording.mp4",
    tags: ["Maintainer"],
    href: "https://hyperschedule.io/",
  },
  {
    title: "Code the Change x ODFW",
    subheading: "AI powered topic generation to analyze survey data for the Oregon Department of Fish and Wildlife",
    image: "/oregon_fish_cover.png",
    // imageAlt: "description of photo",
    video: "/oregon_fish_recording.mp4",
    tags: ["Full Stack", "Social Good"],
  },
  {
    title: "Code the Change x MIT",
    subheading: "Interactive museum exhibit for the Bostom Museum of Science on the use of clinical AI in drug discovery",
    image: "/mitmos_cover.png",
    // imageAlt: "description of photo",
    video: "/mitmos_recording.mp4",
    tags: ["Full Stack", "Social Good"],
  },
  {
    title: "newgreens",
    subheading: "Won 1st place in the Kode With Klossy x Deloitte AI and sustainability mobile app challenge",
    image: "/kwk_cover.png",
    video: "/kwk_recording.mp4",
    tags: ["1st Place", "Mobile App"],
  },
];

export interface ResearchItem {
  title: string;
  advisor: string;
  duration: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

export const researchExperience: ResearchItem[] = [
  {
    title: "Human Movement Biomechanics Lab in Engineering",
    advisor: "Marissa Sinopoli",
    duration: "January 2026 – Present",
    image: "/hmbl_logo.png",
    // imageAlt: "description of photo",
    description: "Currently, we're investigating how different cueing strategies influence athlete's landing biomechanics during a drop vertical jump. We designed and ran a study with 12 NCAA womens athletes and developed Python processing pipelines for data analysis. Ultimately, we hope to reduce ACL injury risk and help coaches provide better instructions to improve athletic performance. ",
  },
  {
    title: "Applied Motion Lab",
    advisor: "Stephen Guy",
    duration: "June 2025 – August 2025",
    image: "/umn_logo.jpg",
    // imageAlt: "description of photo",
    description: "As part of the University of Minnesota's Computing for Good REU program, I worked under Professor Stephen Guy and Shelby Ziccardi to develop machine learning algorithms for analyzing human movement. Our research focused on developing convolutional neural networks to analyze over 25,000 recorded arm reaches and identify patterns in typical human movement. Ultimately, we want to improve diagnostic tools for cerebral palsy by helping researchers better understand and identify differences in motor function.",
  },
  {
    title: "CACTI Lab",
    advisor: "Lynn Kirabo",
    duration: "January 2025 – May 2025",
    image: "/cactilab_logo.jpg",
    // imageAlt: "description of photo",
    description: "The CACTI Lab explores how computer science can be applied at the intersection of climate change and inclusive technology. My project focused on analyzing Los Angeles' Climate Action Plan and visualizing changes to the city's public transit system to identify discrepancies between proposed climate goals and actual infrastructure developments.",
  },
];

export interface CommunityPhoto {
  src?: string;
  alt: string;
  hoverDesc?: string;
}

export interface FeaturedCommunityItem {
  title: string;
  org: string;
  duration: string;
  description: string;
  photos: CommunityPhoto[];
}

export interface CommunityItem {
  title: string;
  org?: string;
  duration: string;
  description: string;
}

export const featuredCommunities: FeaturedCommunityItem[] = [
  {
    title: "President",
    org: "Society of Women Engineers (SWE)",
    duration: "June 2026 – Present",
    description: "I currently lead the Harvey Mudd College SWE chapter, connecting our 80+ members with engineers and professionals from industry through networking events and company visits. I secured $13,750 in funding to support 25 students attending the WE26 National Conference in Boston, coordinating funding allocation and travel logistics. I also organized a STEM outreach conference at Harvey Mudd, welcoming 50+ local middle and high school girls to campus for a day of engineering activities and conversations designed to encourage them to explore STEM.",
    photos: [
      { alt: "SWE photo 1", src: "/swe_1.jpg", hoverDesc: "HMC SWE @ WE26" }, 
      { alt: "SWE photo 2", src: "/swe_2.jpeg", hoverDesc: "Hosting a conference for highschoolers" }, 
      { alt: "SWE photo 3", src: "/swe_3.JPG", hoverDesc: "Company event w/ Stripe" }, 
    ],
  },
  {
    title: "Mentor",
    org: "APISPAM",
    duration: "August 2025 – Present",
    description: "At APISPAM I mentor a group of Mudd underclassmen, helping them navigate their transition to college by sharing advice, showing them around campus, bringing them together for meals, and organizing fun activities throughout the semester (eating lots of food)! Beyond my mentor group, I also help host workshops and events for the broader APISPAM community, creating opportunities for students to build community with one another :)",
    photos: [
      { alt: "APISPAM photo 1", src: "/apispam_2.jpg", hoverDesc: "Making Vietnamese spring rolls!" }, 
      { alt: "APISPAM photo 2", src: "/apispam_1.jpg", hoverDesc: "Dinner with my mentor group <3" }, 
      { alt: "APISPAM photo 3", src: "/apispam_3.jpg", hoverDesc: "APISPAM all together" }, 
    ],
  },
];

export const otherCommunities: CommunityItem[] = [
  {
    title: "Grader and Tutor",
    duration: "August 2025 – Present",
    description: "Grading assistant and tutor for Data Structures and Programming and Introductin to Computer Science at Harvey Mudd College",
  },
  {
    title: "Notion Campus Ambassador",
    duration: "August 2026 – Present",
    description: "Building community and teaching people about my favorite tool!",
  },
];
