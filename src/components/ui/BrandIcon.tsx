import type { ComponentType, CSSProperties } from "react";
import {
  siBlender,
  siCss,
  siDocker,
  siDribbble,
  siElementor,
  siExpress,
  siFacebook,
  siFigma,
  siFirebase,
  siGit,
  siGithub,
  siGmail,
  siGraphql,
  siHtml5,
  siInstagram,
  siJavascript,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siRedis,
  siSqlite,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVercel,
  siWordpress,
  siX,
  siYoutube,
} from "simple-icons";
import {
  Award,
  Briefcase,
  Code2,
  Database,
  ExternalLink,
  Gauge,
  Globe,
  Layers,
  Link2,
  Mail,
  MapPin,
  Monitor,
  PenTool,
  Phone,
  Plug,
  Rocket,
  Search,
  Server,
  Smartphone,
  Sparkles,
} from "lucide-react";

type BrandGlyph = {
  title: string;
  hex: string;
  path: string;
};

type LucideGlyph = ComponentType<{
  className?: string;
  style?: CSSProperties;
  strokeWidth?: number;
  "aria-hidden"?: boolean;
}>;

const brandIcons: Record<string, BrandGlyph> = {
  linkedin: {
    title: "LinkedIn",
    hex: "0A66C2",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  react: siReact,
  nextdotjs: siNextdotjs,
  nextjs: siNextdotjs,
  javascript: siJavascript,
  typescript: siTypescript,
  nodedotjs: siNodedotjs,
  nodejs: siNodedotjs,
  express: siExpress,
  python: siPython,
  java: siOpenjdk,
  openjdk: siOpenjdk,
  html5: siHtml5,
  css3: siCss,
  css: siCss,
  tailwindcss: siTailwindcss,
  postgresql: siPostgresql,
  mysql: siMysql,
  sqlite: siSqlite,
  git: siGit,
  github: siGithub,
  figma: siFigma,
  vercel: siVercel,
  wordpress: siWordpress,
  elementor: siElementor,
  docker: siDocker,
  graphql: siGraphql,
  prisma: siPrisma,
  redis: siRedis,
  firebase: siFirebase,
  blender: siBlender,
  threedotjs: siThreedotjs,
  instagram: siInstagram,
  x: siX,
  twitter: siX,
  youtube: siYoutube,
  dribbble: siDribbble,
  gmail: siGmail,
  facebook: siFacebook,
};

const lucideIcons: Record<string, LucideGlyph> = {
  globe: Globe,
  link: Link2,
  link2: Link2,
  mail: Mail,
  email: Mail,
  phone: Phone,
  location: MapPin,
  map: MapPin,
  database: Database,
  server: Server,
  smartphone: Smartphone,
  plug: Plug,
  monitor: Monitor,
  layers: Layers,
  code: Code2,
  code2: Code2,
  vscode: Code2,
  sparkles: Sparkles,
  award: Award,
  gauge: Gauge,
  briefcase: Briefcase,
  rocket: Rocket,
  search: Search,
  seo: Search,
  palette: PenTool,
  uiux: PenTool,
  responsive: Smartphone,
  api: Plug,
  external: ExternalLink,
};

export function BrandIcon({
  name,
  className,
  style,
  color,
  strokeWidth = 1.7,
  title,
}: {
  name: string;
  className?: string;
  style?: CSSProperties;
  color?: string;
  strokeWidth?: number;
  title?: string;
}) {
  const key = (name || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const brand = brandIcons[key];

  if (brand) {
    return (
      <svg
        viewBox="0 0 24 24"
        className={className}
        style={{ ...style, color: color || `#${brand.hex}` }}
        role={title ? "img" : undefined}
        aria-hidden={title ? undefined : true}
        fill="currentColor"
      >
        {title ? <title>{title}</title> : null}
        <path d={brand.path} />
      </svg>
    );
  }

  const Lucide = lucideIcons[key] || Code2;
  return (
    <Lucide
      className={className}
      style={{ ...style, color: color || undefined }}
      strokeWidth={strokeWidth}
      aria-hidden
    />
  );
}

export function hasBrandIcon(name: string) {
  const key = (name || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  return Boolean(brandIcons[key] || lucideIcons[key]);
}
