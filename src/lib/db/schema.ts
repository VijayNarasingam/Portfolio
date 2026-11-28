import {
  boolean,
  customType,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import type { ProfileContent, SiteSettings } from "@/lib/content/types";

/**
 * Postgres `bytea` is used for media storage. This keeps uploads persistent on
 * any host (including serverless platforms) without a separate object store.
 * Files are served through /api/media/[id] with immutable cache headers.
 */
const bytea = customType<{ data: Buffer; driverData: Buffer }>({
  dataType() {
    return "bytea";
  },
});

export const contentStatus = pgEnum("content_status", ["draft", "published"]);
export const messageStatus = pgEnum("message_status", ["new", "read", "replied", "archived"]);

export const adminUsers = pgTable(
  "admin_users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    username: varchar("username", { length: 64 }).notNull(),
    passwordHash: text("password_hash").notNull(),
    displayName: varchar("display_name", { length: 120 }).notNull().default("Administrator"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
    lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
    passwordChangedAt: timestamp("password_changed_at", { withTimezone: true }),
  },
  (table) => [uniqueIndex("admin_users_username_uq").on(table.username)],
);

export const adminSessions = pgTable(
  "admin_sessions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tokenHash: varchar("token_hash", { length: 64 }).notNull(),
    csrfToken: varchar("csrf_token", { length: 64 }).notNull(),
    adminId: uuid("admin_id")
      .notNull()
      .references(() => adminUsers.id, { onDelete: "cascade" }),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    lastUsedAt: timestamp("last_used_at", { withTimezone: true }).notNull().defaultNow(),
    ipHash: varchar("ip_hash", { length: 64 }),
    userAgent: text("user_agent"),
  },
  (table) => [
    uniqueIndex("admin_sessions_token_uq").on(table.tokenHash),
    index("admin_sessions_admin_idx").on(table.adminId),
    index("admin_sessions_expiry_idx").on(table.expiresAt),
  ],
);

export const rateLimits = pgTable("rate_limits", {
  key: varchar("key", { length: 200 }).primaryKey(),
  count: integer("count").notNull().default(0),
  windowStart: timestamp("window_start", { withTimezone: true }).notNull().defaultNow(),
});

export const mediaAssets = pgTable(
  "media_assets",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    filename: varchar("filename", { length: 255 }).notNull(),
    mimeType: varchar("mime_type", { length: 100 }).notNull(),
    size: integer("size").notNull(),
    width: integer("width"),
    height: integer("height"),
    alt: text("alt").notNull().default(""),
    data: bytea("data").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("media_assets_created_idx").on(table.createdAt)],
);

export const profiles = pgTable("profiles", {
  id: integer("id").primaryKey().default(1),
  draft: jsonb("draft").$type<ProfileContent>().notNull(),
  published: jsonb("published").$type<ProfileContent>().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  publishedAt: timestamp("published_at", { withTimezone: true }).notNull().defaultNow(),
});

export const siteSettings = pgTable("site_settings", {
  id: integer("id").primaryKey().default(1),
  draft: jsonb("draft").$type<SiteSettings>().notNull(),
  published: jsonb("published").$type<SiteSettings>().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  publishedAt: timestamp("published_at", { withTimezone: true }).notNull().defaultNow(),
});

export const projects = pgTable(
  "projects",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    slug: varchar("slug", { length: 180 }).notNull(),
    title: varchar("title", { length: 200 }).notNull(),
    summary: text("summary").notNull().default(""),
    description: text("description").notNull().default(""),
    category: varchar("category", { length: 100 }).notNull().default(""),
    year: varchar("year", { length: 20 }).notNull().default(""),
    thumbnailId: uuid("thumbnail_id").references(() => mediaAssets.id, {
      onDelete: "set null",
    }),
    screenshots: jsonb("screenshots").$type<string[]>().notNull().default([]),
    techStack: jsonb("tech_stack").$type<string[]>().notNull().default([]),
    githubUrl: text("github_url"),
    liveUrl: text("live_url"),
    featured: boolean("featured").notNull().default(false),
    status: contentStatus("status").notNull().default("draft"),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
    publishedAt: timestamp("published_at", { withTimezone: true }),
  },
  (table) => [
    uniqueIndex("projects_slug_uq").on(table.slug),
    index("projects_status_sort_idx").on(table.status, table.sortOrder),
    index("projects_featured_idx").on(table.featured),
  ],
);

export const experiences = pgTable(
  "experiences",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    company: varchar("company", { length: 200 }).notNull(),
    role: varchar("role", { length: 200 }).notNull(),
    location: varchar("location", { length: 160 }).notNull().default(""),
    startDate: varchar("start_date", { length: 40 }).notNull(),
    endDate: varchar("end_date", { length: 40 }).notNull().default(""),
    isCurrent: boolean("is_current").notNull().default(false),
    description: text("description").notNull().default(""),
    responsibilities: jsonb("responsibilities").$type<string[]>().notNull().default([]),
    technologies: jsonb("technologies").$type<string[]>().notNull().default([]),
    companyLogoId: uuid("company_logo_id").references(() => mediaAssets.id, {
      onDelete: "set null",
    }),
    companyImageId: uuid("company_image_id").references(() => mediaAssets.id, {
      onDelete: "set null",
    }),
    status: contentStatus("status").notNull().default("draft"),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
    publishedAt: timestamp("published_at", { withTimezone: true }),
  },
  (table) => [index("experiences_status_sort_idx").on(table.status, table.sortOrder)],
);

export const skillCategories = pgTable(
  "skill_categories",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name", { length: 100 }).notNull(),
    slug: varchar("slug", { length: 120 }).notNull(),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("skill_categories_name_uq").on(table.name),
    uniqueIndex("skill_categories_slug_uq").on(table.slug),
  ],
);

export const skills = pgTable(
  "skills",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name", { length: 120 }).notNull(),
    category: varchar("category", { length: 100 }).notNull(),
    level: integer("level"),
    icon: varchar("icon", { length: 80 }).notNull().default("code"),
    color: varchar("color", { length: 20 }).notNull().default("#8b5cf6"),
    status: contentStatus("status").notNull().default("published"),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("skills_category_idx").on(table.category),
    index("skills_status_sort_idx").on(table.status, table.sortOrder),
  ],
);

export const socialLinks = pgTable(
  "social_links",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    platform: varchar("platform", { length: 80 }).notNull(),
    label: varchar("label", { length: 120 }).notNull(),
    url: text("url").notNull(),
    icon: varchar("icon", { length: 80 }).notNull().default("link"),
    status: contentStatus("status").notNull().default("published"),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("social_links_status_sort_idx").on(table.status, table.sortOrder)],
);

export const services = pgTable(
  "services",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    title: varchar("title", { length: 160 }).notNull(),
    description: text("description").notNull().default(""),
    icon: varchar("icon", { length: 80 }).notNull().default("layers"),
    features: jsonb("features").$type<string[]>().notNull().default([]),
    status: contentStatus("status").notNull().default("published"),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("services_status_sort_idx").on(table.status, table.sortOrder)],
);

export const contactMessages = pgTable(
  "contact_messages",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name", { length: 120 }).notNull(),
    email: varchar("email", { length: 254 }).notNull(),
    subject: varchar("subject", { length: 200 }).notNull().default(""),
    message: text("message").notNull(),
    status: messageStatus("status").notNull().default("new"),
    ipHash: varchar("ip_hash", { length: 64 }),
    userAgent: text("user_agent"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("contact_messages_status_idx").on(table.status),
    index("contact_messages_created_idx").on(table.createdAt),
  ],
);

export const auditLogs = pgTable(
  "audit_logs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    adminId: uuid("admin_id").references(() => adminUsers.id, { onDelete: "set null" }),
    action: varchar("action", { length: 80 }).notNull(),
    entity: varchar("entity", { length: 80 }).notNull().default(""),
    entityId: varchar("entity_id", { length: 120 }).notNull().default(""),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().notNull().default({}),
    ipHash: varchar("ip_hash", { length: 64 }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("audit_logs_created_idx").on(table.createdAt)],
);

export type AdminUser = typeof adminUsers.$inferSelect;
export type AdminSession = typeof adminSessions.$inferSelect;
export type MediaAssetRow = typeof mediaAssets.$inferSelect;
export type ProfileRow = typeof profiles.$inferSelect;
export type SiteSettingsRow = typeof siteSettings.$inferSelect;
export type ProjectRow = typeof projects.$inferSelect;
export type ExperienceRow = typeof experiences.$inferSelect;
export type SkillRow = typeof skills.$inferSelect;
export type SkillCategoryRow = typeof skillCategories.$inferSelect;
export type SocialLinkRow = typeof socialLinks.$inferSelect;
export type ServiceRow = typeof services.$inferSelect;
export type ContactMessageRow = typeof contactMessages.$inferSelect;
