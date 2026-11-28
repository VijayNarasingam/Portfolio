import type {
  AnimationSettings,
  ContactSettings,
  FooterSettings,
  HeroSettings,
  ProfileContent,
  SectionConfig,
  SectionCopy,
  SectionKey,
  SiteSettings,
  StatItem,
} from "./types";

const section = (key: SectionKey, label: string, order: number): SectionConfig => ({
  key,
  label,
  visible: true,
  order,
});

export const DEFAULT_SECTIONS: SectionConfig[] = [
  section("about", "About Me", 1),
  section("experience", "My Experience", 2),
  section("skills", "My Skills", 3),
  section("projects", "My Projects", 4),
  section("services", "What I Do", 5),
  section("contact", "Let's Work Together", 6),
];

export const DEFAULT_SECTION_COPY: Record<SectionKey, SectionCopy> = {
  about: {
    eyebrow: "01 — About",
    title: "About Me",
    subtitle: "A developer who cares about the details that make a product feel considered.",
  },
  experience: {
    eyebrow: "02 — Experience",
    title: "My Experience",
    subtitle: "Where I have been building, shipping and learning.",
  },
  skills: {
    eyebrow: "03 — Toolkit",
    title: "My Skills",
    subtitle: "The technologies and tools I reach for across the stack.",
  },
  projects: {
    eyebrow: "04 — Selected Work",
    title: "My Projects",
    subtitle: "A few real products, dashboards and interfaces I have helped bring to life.",
  },
  services: {
    eyebrow: "05 — Services",
    title: "What I Do",
    subtitle: "Practical ways I can help a team design, build and ship better software.",
  },
  contact: {
    eyebrow: "06 — Contact",
    title: "Let's Work Together",
    subtitle: "Have a project in mind, a role to fill, or just want to say hello?",
  },
};

export const DEFAULT_STATS: StatItem[] = [
  { id: "years", value: "3+", label: "Years Experience", icon: "briefcase" },
  { id: "projects", value: "4+", label: "Projects Shipped", icon: "rocket" },
  { id: "responsive", value: "100%", label: "Responsive Builds", icon: "monitor" },
];

export const DEFAULT_PROFILE: ProfileContent = {
  name: "Vijay Narasingam",
  firstName: "Vijay",
  initials: "VN",
  title: "Full Stack Developer",
  intro:
    "I build modern, scalable and interactive web experiences with a passion for technology and innovation.",
  about:
    "I'm Vijay Narasingam, a full stack developer working where design meets code. I build responsive, user-focused web experiences end to end — from clean information architecture and modern interface design to the code that makes them work.\n\nThe work spans real estate operations, financial services, a digital studio site and manufacturing quality inspection. I care about the details that make a product feel considered: performance, accessibility, and how it holds together on every screen.",
  background:
    "I work across the stack: React interfaces on the front, Node and Java services behind them, and relational databases underneath. My project experience covers operations dashboards, marketing sites, financial calculators and role-based inspection tools.\n\nI enjoy the space between design and engineering — translating an interface idea into a system that is fast, accessible and maintainable.",
  interests: [
    "Interface systems",
    "3D on the web",
    "Performance",
    "Accessibility",
    "Developer tooling",
    "AI-assisted products",
  ],
  careerGoals:
    "To keep building products where thoughtful design and solid engineering meet — with a focus on performance, accessibility and real-world usefulness.",
  avatarMediaId: null,
  aboutImageMediaId: null,
  resumeUrl: "/resume",
  profileInfo: [
    { label: "Focus", value: "Full stack product engineering" },
    { label: "Based in", value: "Krishnagiri, Tamil Nadu, India" },
    { label: "Working style", value: "Design-minded, detail-oriented" },
    { label: "Availability", value: "Open to full-time roles and considered freelance work" },
  ],
};

export const DEFAULT_HERO: HeroSettings = {
  eyebrow: "Hi, I'm",
  badge: "Available for new opportunities",
  primaryCta: "Explore My Work",
  secondaryCta: "Watch Intro",
  contactCta: "Let's Connect",
  backgroundMediaId: null,
  show3d: true,
  avatarMode: "procedural",
  avatarMediaId: null,
  avatarScale: 1,
  avatarRotation: 0,
  avatarPositionY: 0,
  particles: true,
  floatingIcons: true,
  autoRotate: true,
  animationIntensity: 0.8,
  scrollAnimation: true,
};

export const DEFAULT_CONTACT: ContactSettings = {
  email: "vijaynarasingam12@gmail.com",
  phone: "+91 93453 28022",
  location: "Krishnagiri, Tamil Nadu, India",
  availability: "Open to full-time roles and considered freelance work.",
  responseTime: "Usually within 1–2 business days.",
  successMessage: "Thanks — your message is in my inbox. I'll get back to you soon.",
};

export const DEFAULT_FOOTER: FooterSettings = {
  tagline: "Have a project in mind or just want to say hello?",
  copyright: "© {year} Vijay Narasingam. All rights reserved.",
};

export const DEFAULT_ANIMATIONS: AnimationSettings = {
  enabled: true,
  particles: true,
  floatingIcons: true,
  revealOnScroll: true,
  smoothScroll: true,
};

export const DEFAULT_SETTINGS: SiteSettings = {
  siteName: "Vijay Narasingam",
  seoTitle: "Vijay Narasingam — Full Stack Developer",
  seoDescription:
    "Full stack developer building modern, scalable and interactive web experiences with a passion for technology and innovation.",
  hero: DEFAULT_HERO,
  sections: DEFAULT_SECTIONS,
  sectionCopy: DEFAULT_SECTION_COPY,
  stats: DEFAULT_STATS,
  contact: DEFAULT_CONTACT,
  footer: DEFAULT_FOOTER,
  animations: DEFAULT_ANIMATIONS,
};

export const DEFAULT_SKILL_CATEGORIES = [
  { name: "Frontend Development", slug: "frontend-development", sortOrder: 1 },
  { name: "Backend Development", slug: "backend-development", sortOrder: 2 },
  { name: "Programming Languages", slug: "programming-languages", sortOrder: 3 },
  { name: "Databases", slug: "databases", sortOrder: 4 },
  { name: "Development Tools", slug: "development-tools", sortOrder: 5 },
  { name: "Other Technical Skills", slug: "other-technical-skills", sortOrder: 6 },
] as const;

export const SUPPORTED_SKILL_ICONS = [
  "react",
  "nextdotjs",
  "typescript",
  "javascript",
  "nodedotjs",
  "express",
  "python",
  "java",
  "html5",
  "css3",
  "tailwindcss",
  "postgresql",
  "mysql",
  "sqlite",
  "mongodb",
  "git",
  "github",
  "figma",
  "vercel",
  "wordpress",
  "elementor",
  "docker",
  "graphql",
  "prisma",
  "redis",
  "firebase",
  "blender",
  "threedotjs",
  "api",
  "seo",
  "responsive",
  "uiux",
] as const;

export const SUPPORTED_STAT_ICONS = [
  "briefcase",
  "rocket",
  "monitor",
  "code",
  "sparkles",
  "award",
  "layers",
  "gauge",
] as const;

export const SUPPORTED_SERVICE_ICONS = [
  "layers",
  "monitor",
  "server",
  "smartphone",
  "plug",
  "database",
  "code",
  "sparkles",
] as const;
