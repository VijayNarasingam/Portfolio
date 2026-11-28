export const SECTION_KEYS = [
  "about",
  "experience",
  "skills",
  "projects",
  "services",
  "contact",
] as const;

export type SectionKey = (typeof SECTION_KEYS)[number];

export type SectionCopy = {
  eyebrow: string;
  title: string;
  subtitle: string;
};

export type SectionConfig = {
  key: SectionKey;
  label: string;
  visible: boolean;
  order: number;
};

export type StatItem = {
  id: string;
  value: string;
  label: string;
  icon: string;
};

export type ProfileInfoItem = {
  label: string;
  value: string;
};

export type ProfileContent = {
  name: string;
  firstName: string;
  initials: string;
  title: string;
  intro: string;
  about: string;
  background: string;
  interests: string[];
  careerGoals: string;
  avatarMediaId: string | null;
  aboutImageMediaId: string | null;
  resumeUrl: string;
  profileInfo: ProfileInfoItem[];
};

export type AvatarMode = "procedural" | "glb";

export type HeroSettings = {
  eyebrow: string;
  badge: string;
  primaryCta: string;
  secondaryCta: string;
  contactCta: string;
  backgroundMediaId: string | null;
  show3d: boolean;
  avatarMode: AvatarMode;
  avatarMediaId: string | null;
  avatarScale: number;
  avatarRotation: number;
  avatarPositionY: number;
  particles: boolean;
  floatingIcons: boolean;
  autoRotate: boolean;
  animationIntensity: number;
  scrollAnimation: boolean;
};

export type ContactSettings = {
  email: string;
  phone: string;
  location: string;
  availability: string;
  responseTime: string;
  successMessage: string;
};

export type FooterSettings = {
  tagline: string;
  copyright: string;
};

export type AnimationSettings = {
  enabled: boolean;
  particles: boolean;
  floatingIcons: boolean;
  revealOnScroll: boolean;
  smoothScroll: boolean;
};

export type SiteSettings = {
  siteName: string;
  seoTitle: string;
  seoDescription: string;
  hero: HeroSettings;
  sections: SectionConfig[];
  sectionCopy: Record<SectionKey, SectionCopy>;
  stats: StatItem[];
  contact: ContactSettings;
  footer: FooterSettings;
  animations: AnimationSettings;
};

export type ProjectContent = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  category: string;
  year: string;
  thumbnailId: string | null;
  screenshots: string[];
  techStack: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  featured: boolean;
  status: ContentStatus;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
};

export type ExperienceContent = {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string;
  responsibilities: string[];
  technologies: string[];
  companyLogoId: string | null;
  companyImageId: string | null;
  status: ContentStatus;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
};

export type SkillContent = {
  id: string;
  name: string;
  category: string;
  level: number | null;
  icon: string;
  color: string;
  status: ContentStatus;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export type SocialLinkContent = {
  id: string;
  platform: string;
  label: string;
  url: string;
  icon: string;
  status: ContentStatus;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export type ServiceContent = {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  status: ContentStatus;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export type SkillCategory = {
  id: string;
  name: string;
  slug: string;
  sortOrder: number;
  createdAt: string;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "new" | "read" | "replied" | "archived";
  ipHash: string | null;
  userAgent: string | null;
  createdAt: string;
};

export type MediaAsset = {
  id: string;
  filename: string;
  mimeType: string;
  size: number;
  width: number | null;
  height: number | null;
  alt: string;
  createdAt: string;
};

export type ContentStatus = "draft" | "published";

export type PublicSiteData = {
  profile: ProfileContent;
  settings: SiteSettings;
  projects: ProjectContent[];
  featuredProjects: ProjectContent[];
  experiences: ExperienceContent[];
  skills: SkillContent[];
  skillCategories: SkillCategory[];
  socialLinks: SocialLinkContent[];
  services: ServiceContent[];
  preview: boolean;
};
