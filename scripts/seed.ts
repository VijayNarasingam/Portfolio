import { readFile } from "node:fs/promises";
import path from "node:path";
import { eq } from "drizzle-orm";
import { db, pool } from "../src/lib/db/index";
import {
  adminUsers,
  experiences,
  mediaAssets,
  profiles,
  projects,
  services,
  siteSettings,
  skillCategories,
  skills,
  socialLinks,
} from "../src/lib/db/schema";
import {
  DEFAULT_PROFILE,
  DEFAULT_SETTINGS,
  DEFAULT_SKILL_CATEGORIES,
} from "../src/lib/content/defaults";
import { hashPassword } from "../src/lib/auth/password";

const seedAssetsDir = path.resolve(process.cwd(), "seed-assets");

async function seedAdmin() {
  const username = (process.env.ADMIN_USERNAME || "vijay").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!password || password.length < 12) {
    throw new Error(
      "ADMIN_PASSWORD must be set in .env.local and be at least 12 characters long.",
    );
  }

  const [existing] = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.username, username))
    .limit(1);

  if (existing) {
    if (process.env.SEED_RESET_ADMIN === "true") {
      await db
        .update(adminUsers)
        .set({
          passwordHash: await hashPassword(password),
          passwordChangedAt: new Date(),
          updatedAt: new Date(),
        })
        .where(eq(adminUsers.id, existing.id));
      console.log(`Updated password for existing administrator "${username}".`);
    } else {
      console.log(`Administrator "${username}" already exists. Password left unchanged.`);
    }
    return;
  }

  await db.insert(adminUsers).values({
    username,
    passwordHash: await hashPassword(password),
    displayName: "Vijay Narasingam",
    passwordChangedAt: new Date(),
  });
  console.log(`Created administrator "${username}".`);
}

async function seedSingletonContent() {
  const [profileRow] = await db.select().from(profiles).where(eq(profiles.id, 1)).limit(1);
  if (!profileRow) {
    await db.insert(profiles).values({
      id: 1,
      draft: DEFAULT_PROFILE,
      published: DEFAULT_PROFILE,
    });
    console.log("Seeded profile content.");
  } else {
    console.log("Profile content already exists.");
  }

  const [settingsRow] = await db
    .select()
    .from(siteSettings)
    .where(eq(siteSettings.id, 1))
    .limit(1);
  if (!settingsRow) {
    await db.insert(siteSettings).values({
      id: 1,
      draft: DEFAULT_SETTINGS,
      published: DEFAULT_SETTINGS,
    });
    console.log("Seeded site settings.");
  } else {
    console.log("Site settings already exist.");
  }
}

async function seedCategories() {
  for (const category of DEFAULT_SKILL_CATEGORIES) {
    await db
      .insert(skillCategories)
      .values({
        name: category.name,
        slug: category.slug,
        sortOrder: category.sortOrder,
      })
      .onConflictDoNothing();
  }
  console.log("Skill categories ensured.");
}

async function seedSkills() {
  const existing = await db.select({ id: skills.id }).from(skills).limit(1);
  if (existing.length) {
    console.log("Skills already exist. Skipping skill seed.");
    return;
  }

  const skillSeed = [
    ["React", "Frontend Development", "react", "#61DAFB"],
    ["Next.js", "Frontend Development", "nextdotjs", "#ffffff"],
    ["JavaScript", "Frontend Development", "javascript", "#F7DF1E"],
    ["TypeScript", "Frontend Development", "typescript", "#3178C6"],
    ["HTML & CSS", "Frontend Development", "html5", "#E34F26"],
    ["Tailwind CSS", "Frontend Development", "tailwindcss", "#06B6D4"],
    ["Node.js", "Backend Development", "nodedotjs", "#5FA04E"],
    ["Express.js", "Backend Development", "express", "#ffffff"],
    ["REST APIs", "Backend Development", "api", "#8B5CF6"],
    ["Java", "Backend Development", "java", "#F89820"],
    ["Python", "Programming Languages", "python", "#3776AB"],
    ["SQL", "Programming Languages", "database", "#60A5FA"],
    ["PostgreSQL", "Databases", "postgresql", "#4169E1"],
    ["MySQL", "Databases", "mysql", "#4479A1"],
    ["SQLite", "Databases", "sqlite", "#003B57"],
    ["Git", "Development Tools", "git", "#F05032"],
    ["GitHub", "Development Tools", "github", "#ffffff"],
    ["Figma", "Development Tools", "figma", "#F24E1E"],
    ["Vercel", "Development Tools", "vercel", "#ffffff"],
    ["VS Code", "Development Tools", "vscode", "#007ACC"],
    ["WordPress", "Other Technical Skills", "wordpress", "#21759B"],
    ["Elementor", "Other Technical Skills", "elementor", "#92003B"],
    ["SEO", "Other Technical Skills", "seo", "#22C55E"],
    ["Responsive Design", "Other Technical Skills", "responsive", "#38BDF8"],
    ["UI/UX", "Other Technical Skills", "uiux", "#C084FC"],
    ["API Integration", "Other Technical Skills", "api", "#8B5CF6"],
  ] as const;

  await db.insert(skills).values(
    skillSeed.map(([name, category, icon, color], index) => ({
      name,
      category,
      icon,
      color,
      level: null,
      status: "published" as const,
      sortOrder: index + 1,
    })),
  );
  console.log(`Seeded ${skillSeed.length} skills.`);
}

async function seedSocialLinks() {
  const existing = await db.select({ id: socialLinks.id }).from(socialLinks).limit(1);
  if (existing.length) {
    console.log("Social links already exist. Skipping social seed.");
    return;
  }

  await db.insert(socialLinks).values([
    {
      platform: "GitHub",
      label: "GitHub",
      url: "https://github.com/VijayNarasingam",
      icon: "github",
      status: "published",
      sortOrder: 1,
    },
    {
      platform: "LinkedIn",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/vijaynarasingam/",
      icon: "linkedin",
      status: "published",
      sortOrder: 2,
    },
    {
      platform: "Portfolio",
      label: "Portfolio",
      url: "https://vijaynarasingam.github.io/Portfolio/",
      icon: "globe",
      status: "published",
      sortOrder: 3,
    },
  ]);
  console.log("Seeded social links. Add Instagram in Admin → Social Links.");
}

async function seedServices() {
  const existing = await db.select({ id: services.id }).from(services).limit(1);
  if (existing.length) {
    console.log("Services already exist. Skipping service seed.");
    return;
  }

  await db.insert(services).values([
    {
      title: "Full Stack Development",
      description:
        "End-to-end product development, from the first interface decision to the API, database and deployment behind it.",
      icon: "layers",
      features: ["Product thinking", "Frontend + backend", "Deployment"],
      status: "published",
      sortOrder: 1,
    },
    {
      title: "Frontend Development",
      description:
        "Responsive, accessible interfaces built with React, Next.js and modern CSS — with motion where it helps, not where it distracts.",
      icon: "monitor",
      features: ["React & Next.js", "Design systems", "Motion & interaction"],
      status: "published",
      sortOrder: 2,
    },
    {
      title: "Backend Development",
      description:
        "Typed APIs, authentication, business logic and integrations built to be secure, observable and straightforward to maintain.",
      icon: "server",
      features: ["Node.js & Express", "Authentication", "Validation"],
      status: "published",
      sortOrder: 3,
    },
    {
      title: "Responsive Website Development",
      description:
        "Mobile-first websites that hold together from a small Android screen to a wide desktop, with performance treated as a feature.",
      icon: "smartphone",
      features: ["Mobile-first", "Cross-browser", "Performance budgets"],
      status: "published",
      sortOrder: 4,
    },
    {
      title: "API Integration",
      description:
        "Connecting products to the services they depend on — payments, email, maps, AI or internal systems — with careful error handling.",
      icon: "plug",
      features: ["REST APIs", "Third-party services", "Error handling"],
      status: "published",
      sortOrder: 5,
    },
    {
      title: "Database Management",
      description:
        "Relational data modelling, migrations, queries and backups with PostgreSQL and MySQL — designed for integrity and speed.",
      icon: "database",
      features: ["Schema design", "Migrations", "Query tuning"],
      status: "published",
      sortOrder: 6,
    },
  ]);
  console.log("Seeded services.");
}

async function seedExperience() {
  const existing = await db.select({ id: experiences.id }).from(experiences).limit(1);
  if (existing.length) {
    console.log("Experience entries already exist. Skipping experience seed.");
    return;
  }

  await db.insert(experiences).values({
    company: "Main Motive LLP",
    role: "Full Stack Developer",
    location: "",
    startDate: "2023",
    endDate: "",
    isCurrent: true,
    description:
      "Full Stack Developer at Main Motive LLP, building scalable web applications with modern technologies.",
    responsibilities: [
      "Developed scalable web applications",
      "Worked on modern technologies",
      "Contributed to innovative solutions",
    ],
    technologies: ["React", "Next.js", "Node.js", "PostgreSQL"],
    status: "published",
    sortOrder: 1,
    publishedAt: new Date(),
  });
  console.log("Seeded Main Motive LLP experience.");
}

type SeedProject = {
  slug: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  techStack: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  featured: boolean;
  sortOrder: number;
  asset: string;
};

const seedProjects: SeedProject[] = [
  {
    slug: "ayngaran-futura",
    title: "Ayngaran Futura",
    category: "Real estate operations",
    year: "2026",
    summary:
      "A plot-sales dashboard that brings projects, marketers, bookings, loans and daily vouchers into one working system.",
    techStack: ["Dashboard", "JavaScript", "Responsive UI"],
    githubUrl: "https://github.com/VijayNarasingam/Ayngaran-Futura",
    liveUrl: "https://ayngaran-futura.vercel.app/#/marketers",
    featured: true,
    sortOrder: 1,
    asset: "ayngaran.webp",
  },
  {
    slug: "brainwaystech-llp",
    title: "BrainwaysTech LLP",
    category: "Company website",
    year: "2026",
    summary:
      "A marketing site for a digital studio — AI, web, app and digital marketing services presented as one considered practice.",
    techStack: ["Vite", "React", "Responsive UI"],
    githubUrl: null,
    liveUrl: "https://brainwaystech-llp.vercel.app",
    featured: true,
    sortOrder: 2,
    asset: "brainways.webp",
  },
  {
    slug: "surkhaab-consultants",
    title: "Surkhaab Consultants",
    category: "Financial services",
    year: "2025",
    summary:
      "A lending site for Indian SMEs, with business, car and personal loan products and an EMI calculator.",
    techStack: ["HTML", "CSS", "JavaScript", "EMI calculator"],
    githubUrl: null,
    liveUrl: "https://www.surkhaabconsultants.com",
    featured: true,
    sortOrder: 3,
    asset: "surkhaab.webp",
  },
  {
    slug: "nexora-checksheet",
    title: "Nexora CheckSheet",
    category: "Quality inspection platform",
    year: "2026",
    summary:
      "A role-based inspection system for manufacturing quality control — category-specific check sheets, live tracking and printable reports.",
    techStack: ["Product UI", "Dashboard", "SQL"],
    githubUrl: "https://github.com/VijayNarasingam/nexora-checksheet",
    liveUrl: "https://nexora-checksheet.vercel.app",
    featured: false,
    sortOrder: 4,
    asset: "nexora.webp",
  },
];

async function seedProjectsAndMedia() {
  const existing = await db.select({ id: projects.id }).from(projects).limit(1);
  if (existing.length) {
    console.log("Projects already exist. Skipping project seed.");
    return;
  }

  for (const project of seedProjects) {
    let [asset] = await db
      .select()
      .from(mediaAssets)
      .where(eq(mediaAssets.filename, project.asset))
      .limit(1);

    if (!asset) {
      const buffer = await readFile(path.join(seedAssetsDir, project.asset));
      [asset] = await db
        .insert(mediaAssets)
        .values({
          filename: project.asset,
          mimeType: "image/webp",
          size: buffer.byteLength,
          width: null,
          height: null,
          alt: `${project.title} preview`,
          data: buffer,
        })
        .returning();
    }

    await db.insert(projects).values({
      slug: project.slug,
      title: project.title,
      summary: project.summary,
      description: [
        project.summary,
        "",
        "## Built with",
        ...project.techStack.map((tech) => `- ${tech}`),
      ].join("\n"),
      category: project.category,
      year: project.year,
      thumbnailId: asset.id,
      screenshots: [asset.id],
      techStack: project.techStack,
      githubUrl: project.githubUrl,
      liveUrl: project.liveUrl,
      featured: project.featured,
      status: "published",
      sortOrder: project.sortOrder,
      publishedAt: new Date(),
    });
  }

  console.log(`Seeded ${seedProjects.length} projects with screenshots.`);
}

async function main() {
  console.log("Seeding portfolio database...");
  await seedAdmin();
  await seedSingletonContent();
  await seedCategories();
  await seedSkills();
  await seedSocialLinks();
  await seedServices();
  await seedExperience();
  await seedProjectsAndMedia();
  console.log("Seed complete.");
}

main()
  .catch((error) => {
    console.error("\nSeed failed:", error);
    console.error(
      "\nIf the tables do not exist yet, run `npm run db:generate && npm run db:migrate` first.",
    );
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
