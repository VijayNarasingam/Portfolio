import { z } from "zod";
import { SECTION_KEYS } from "@/lib/content/types";
import { isHttpUrl } from "@/lib/utils";

const text = (max: number, min = 1) =>
  z.string().trim().min(min, "This field is required.").max(max, "This value is too long.");

const optionalUrl = z.preprocess(
  (value: unknown) => (value === null || value === undefined ? "" : value),
  z
    .string()
    .trim()
    .max(2048)
    .refine((value) => value === "" || isHttpUrl(value), "Enter a valid http(s) URL.")
    .transform((value) => (value === "" ? null : value)),
) as unknown as z.ZodType<string | null>;

const optionalMediaId = z.preprocess(
  (value: unknown) => (value === "" || value === undefined ? null : value),
  z.string().uuid("Invalid media reference.").nullable(),
) as unknown as z.ZodType<string | null>;

const mediaIdList = z
  .array(z.string().uuid("Invalid media reference."))
  .max(20)
  .default([]);

const stringList = (maxItems: number, maxLength = 80) =>
  z.array(z.string().trim().min(1).max(maxLength)).max(maxItems).default([]);

const statusSchema = z.enum(["draft", "published"]);

const sortOrderSchema = z.coerce.number().int().min(-9999).max(9999).default(0);

const slugSchema = z
  .string()
  .trim()
  .max(180)
  .refine(
    (value) => value === "" || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value),
    "Use lowercase letters, numbers and hyphens only.",
  );

const sectionCopySchema = z.object({
  eyebrow: text(80),
  title: text(120),
  subtitle: text(400),
});

export const loginSchema = z.object({
  username: z.string().trim().min(1, "Username is required.").max(64),
  password: z.string().min(1, "Password is required.").max(128),
});

export const contactSchema = z.object({
  name: text(120, 2),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  subject: z.string().trim().max(200).optional().default(""),
  message: text(5000, 10),
  website: z.string().max(200).optional().default(""),
});

export const profileSchema = z.object({
  name: text(120),
  firstName: text(80),
  initials: text(4),
  title: text(120),
  intro: text(1000),
  about: text(8000),
  background: z.string().trim().max(8000).default(""),
  interests: stringList(20, 80),
  careerGoals: z.string().trim().max(2000).default(""),
  avatarMediaId: optionalMediaId,
  aboutImageMediaId: optionalMediaId,
  resumeUrl: z
    .string()
    .trim()
    .max(500)
    .refine(
      (value) => value.startsWith("/") || isHttpUrl(value),
      "Use a relative path such as /resume or a full http(s) URL.",
    )
    .default("/resume"),
  profileInfo: z
    .array(
      z.object({
        label: text(80),
        value: text(200),
      }),
    )
    .max(12)
    .default([]),
});

const heroSchema = z.object({
  eyebrow: text(80),
  badge: text(120),
  primaryCta: text(60),
  secondaryCta: text(60),
  contactCta: text(60),
  backgroundMediaId: optionalMediaId,
  show3d: z.boolean(),
  avatarMode: z.enum(["procedural", "glb"]),
  avatarMediaId: optionalMediaId,
  avatarScale: z.coerce.number().min(0.5).max(2),
  avatarRotation: z.coerce.number().min(-180).max(180),
  avatarPositionY: z.coerce.number().min(-1).max(1),
  particles: z.boolean(),
  floatingIcons: z.boolean(),
  autoRotate: z.boolean(),
  animationIntensity: z.coerce.number().min(0).max(1),
  scrollAnimation: z.boolean(),
});

const sectionsSchema = z
  .array(
    z.object({
      key: z.enum(SECTION_KEYS),
      label: text(80),
      visible: z.boolean(),
      order: z.coerce.number().int().min(0).max(100),
    }),
  )
  .min(SECTION_KEYS.length)
  .max(12)
  .refine(
    (sections) => new Set(sections.map((section) => section.key)).size === sections.length,
    "Each section can only appear once.",
  );

const statsSchema = z
  .array(
    z.object({
      id: text(60),
      value: text(20),
      label: text(80),
      icon: text(60),
    }),
  )
  .max(8);

export const settingsSchema = z.object({
  siteName: text(120),
  seoTitle: text(160),
  seoDescription: text(320),
  hero: heroSchema,
  sections: sectionsSchema,
  sectionCopy: z.object({
    about: sectionCopySchema,
    experience: sectionCopySchema,
    skills: sectionCopySchema,
    projects: sectionCopySchema,
    services: sectionCopySchema,
    contact: sectionCopySchema,
  }),
  stats: statsSchema,
  contact: z.object({
    email: z.string().trim().email("Enter a valid contact email.").max(254),
    phone: z.string().trim().max(40),
    location: z.string().trim().max(160),
    availability: z.string().trim().max(300),
    responseTime: z.string().trim().max(160),
    successMessage: z.string().trim().max(500),
  }),
  footer: z.object({
    tagline: z.string().trim().max(300),
    copyright: z.string().trim().max(300),
  }),
  animations: z.object({
    enabled: z.boolean(),
    particles: z.boolean(),
    floatingIcons: z.boolean(),
    revealOnScroll: z.boolean(),
    smoothScroll: z.boolean(),
  }),
});

export const projectSchema = z.object({
  title: text(200),
  slug: slugSchema.default(""),
  summary: z.string().trim().max(600).default(""),
  description: z.string().trim().max(20000).default(""),
  category: z.string().trim().max(100).default(""),
  year: z.string().trim().max(20).default(""),
  thumbnailId: optionalMediaId,
  screenshots: mediaIdList,
  techStack: stringList(30, 60),
  githubUrl: optionalUrl,
  liveUrl: optionalUrl,
  featured: z.boolean().default(false),
  status: statusSchema.default("draft"),
  sortOrder: sortOrderSchema,
});

export const experienceSchema = z.object({
  company: text(200),
  role: text(200),
  location: z.string().trim().max(160).default(""),
  startDate: text(40),
  endDate: z.string().trim().max(40).default(""),
  isCurrent: z.boolean().default(false),
  description: z.string().trim().max(8000).default(""),
  responsibilities: stringList(30, 300),
  technologies: stringList(30, 80),
  companyLogoId: optionalMediaId,
  companyImageId: optionalMediaId,
  status: statusSchema.default("draft"),
  sortOrder: sortOrderSchema,
});

export const skillSchema = z.object({
  name: text(120),
  category: text(100),
  level: z.preprocess(
    (value: unknown) => (value === "" || value === null || value === undefined ? null : value),
    z.coerce.number().int().min(0).max(100).nullable(),
  ) as unknown as z.ZodType<number | null>,
  icon: z.string().trim().min(1).max(80).default("code"),
  color: z
    .string()
    .trim()
    .regex(/^#[0-9a-fA-F]{6}$/, "Use a six-digit hex colour.")
    .default("#8b5cf6"),
  status: statusSchema.default("published"),
  sortOrder: sortOrderSchema,
});

export const skillCategorySchema = z.object({
  name: text(100),
  slug: slugSchema.default(""),
  sortOrder: sortOrderSchema,
});

export const socialLinkSchema = z.object({
  platform: text(80),
  label: text(120),
  url: z.string().trim().url("Enter a valid URL.").max(2048),
  icon: z.string().trim().min(1).max(80).default("link"),
  status: statusSchema.default("published"),
  sortOrder: sortOrderSchema,
});

export const serviceSchema = z.object({
  title: text(160),
  description: text(4000),
  icon: z.string().trim().min(1).max(80).default("layers"),
  features: stringList(12, 160),
  status: statusSchema.default("published"),
  sortOrder: sortOrderSchema,
});

export const messageStatusSchema = z.object({
  status: z.enum(["new", "read", "replied", "archived"]),
});

export const passwordChangeSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required.").max(128),
    newPassword: z
      .string()
      .min(12, "Use at least 12 characters.")
      .max(128)
      .regex(/[A-Za-z]/, "Include at least one letter.")
      .regex(/[0-9]/, "Include at least one number."),
    confirmPassword: z.string().min(1).max(128),
  })
  .refine((value) => value.newPassword === value.confirmPassword, {
    message: "The new passwords do not match.",
    path: ["confirmPassword"],
  })
  .refine((value) => value.currentPassword !== value.newPassword, {
    message: "Choose a password different from the current one.",
    path: ["newPassword"],
  });

export const partialStatusSchema = z.object({
  status: statusSchema,
});

export const partialOrderSchema = z.object({
  sortOrder: z.coerce.number().int().min(-9999).max(9999),
});

export const partialProjectSchema = z.object({
  status: statusSchema.optional(),
  featured: z.boolean().optional(),
  sortOrder: z.coerce.number().int().min(-9999).max(9999).optional(),
});

export const partialSocialSchema = z.object({
  status: statusSchema.optional(),
  sortOrder: z.coerce.number().int().min(-9999).max(9999).optional(),
});

export const previewStartSchema = z.object({
  to: z
    .string()
    .trim()
    .max(500)
    .refine(
      (value) => value.startsWith("/") && !value.startsWith("//") && !value.startsWith("/admin"),
      "Preview path is not allowed.",
    )
    .default("/"),
});

export const mediaAltSchema = z.object({
  alt: z.string().trim().max(300).default(""),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;
export type SettingsInput = z.infer<typeof settingsSchema>;
export type ProjectInput = z.infer<typeof projectSchema>;
export type ExperienceInput = z.infer<typeof experienceSchema>;
export type SkillInput = z.infer<typeof skillSchema>;
export type SkillCategoryInput = z.infer<typeof skillCategorySchema>;
export type SocialLinkInput = z.infer<typeof socialLinkSchema>;
export type ServiceInput = z.infer<typeof serviceSchema>;
export type PasswordChangeInput = z.infer<typeof passwordChangeSchema>;
