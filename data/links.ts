export const socialLinks = {
  linkedin: "https://linkedin.com/in/jasmineeliu",
  github: "https://github.com/jasmineeliu",
  resume: "/resume.pdf",
} as const;

export const profileLinks = [
  { href: socialLinks.github, label: "github" },
  { href: socialLinks.linkedin, label: "linkedin" },
] as const;

export const connectLinks = [
  { href: socialLinks.linkedin, label: "linkedin" },
  { href: socialLinks.github, label: "github" },
  { href: socialLinks.resume, label: "resume" },
] as const;
