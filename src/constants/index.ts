// src/constants/index.ts

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export const BIO = {
  name: "Israel Tumininu",
  role: "Full Stack Engineer",
  tagline: "Crafting scalable web experiences with precision and purpose.",
  about: "I'm a developer who bridges the gap between complex backend logic and intuitive frontend design. With a focus on performance and accessibility, I build tools that actually move the needle for businesses.",
};

export const SKILLS = [
  { category: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "TypeScript"] },
  { category: "Backend", items: ["Node.js", "Supabase", "Cloudinary"] },
  { category: "Design", items: ["Google Stitch", "Figma", "Pinterest"] },
];

export const PROJECTS = [
  {
    title: "VeriVote",
    description:
      "A secure voting platform for university elections — transparent, auditable, and built for scale.",
    role: "Full Stack Dev",
    highlights: [
      "Secure auth with MFA and duplicate-vote prevention",
      "Candidate filtering, manifesto hub, and live results",
    ],
    stat: "12k+ active voters · 99.9% uptime",
    image: "/projects/verivote.jpg",
    tags: ["Next.js", "Supabase", "Node.js"],
    link: "https://verivoteapp.vercel.app/",
  },
  {
    title: "PinVault",
    description:
      "A private media vault for storing photos and files with a clean, secure sign-in experience.",
    role: "Full Stack Dev",
    highlights: [
      "User auth with protected private collections",
      "Cloudinary-powered media uploads and storage",
    ],
    stat: "Cross-device · encrypted uploads",
    image: "/projects/pinvault.jpg",
    tags: ["React", "Cloudinary", "Supabase"],
    link: "https://pinvault-one.vercel.app/",
  },
  {
    title: "Notea",
    description:
      "A minimalist notes app for capturing ideas, to-dos, and daily thoughts in one workspace.",
    role: "Full Stack Dev",
    highlights: [
      "Category filters — Personal, Work, Ideas, To-Do",
      "Rich editor with dark mode and instant search",
    ],
    stat: "Mobile-first · zero clutter",
    image: "/projects/notea.png",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    link: "https://my-app-eight-gray-37.vercel.app/",
  },
  {
    title: "Traffic Link",
    description:
      "A smart traffic dashboard for monitoring intersections and optimizing signal timing in real time.",
    role: "Full Stack Dev",
    highlights: [
      "450 ANPR camera nodes with live density telemetry",
      "AI signal scheduling and emergency V2I overrides",
    ],
    stat: "99.8% grid uptime · Owo corridor",
    image: "/projects/traffic-link.jpg",
    tags: ["React", "Node.js", "IoT"],
    link: "https://traffic-system-v1.vercel.app/",
  },
];

export const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/TummyIsrael" },
  { label: "LinkedIn", href: "https://linkedin.com/in/yourusername" },
  { label: "Twitter", href: "https://twitter.com/yourusername" },
];

export const ROTATING_HIGHLIGHTS = [
  {
    value: "4",
    label: "Live Products",
    detail: "VeriVote, PinVault, Notea & Traffic Link — all deployed",
  },
  {
    value: "12k+",
    label: "Active Voters",
    detail: "Students using VeriVote for secure university elections",
  },
  {
    value: "99.9%",
    label: "Platform Uptime",
    detail: "Reliable, production-ready apps built to scale",
  },
  {
    value: "450",
    label: "ANPR Nodes",
    detail: "Live traffic telemetry on the Traffic Link dashboard",
  },
  {
    value: "10+",
    label: "Technologies",
    detail: "React, Next.js, Node.js, Supabase, Cloudinary & more",
  },
];