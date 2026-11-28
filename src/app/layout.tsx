import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { getSiteUrl } from "@/lib/utils";
import "./globals.css";

const display = localFont({
  src: "../fonts/bricolage-grotesque-latin-wght-normal.woff2",
  variable: "--font-display",
  weight: "200 800",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

const body = localFont({
  src: "../fonts/manrope-latin-wght-normal.woff2",
  variable: "--font-body",
  weight: "200 800",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const mono = localFont({
  src: [
    {
      path: "../fonts/space-mono-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/space-mono-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-mono",
  display: "swap",
  fallback: ["Consolas", "monospace"],
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Vijay Narasingam — Portfolio",
  title: {
    default: "Vijay Narasingam — Full Stack Developer",
    template: "%s | Vijay Narasingam",
  },
  description:
    "Full stack developer building modern, scalable and interactive web experiences with a passion for technology and innovation.",
  authors: [{ name: "Vijay Narasingam", url: siteUrl }],
  creator: "Vijay Narasingam",
  keywords: [
    "Vijay Narasingam",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js",
    "PostgreSQL",
    "Portfolio",
    "Tamil Nadu",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Vijay Narasingam",
    title: "Vijay Narasingam — Full Stack Developer",
    description:
      "Full stack developer building modern, scalable and interactive web experiences.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vijay Narasingam — Full Stack Developer",
    description:
      "Full stack developer building modern, scalable and interactive web experiences.",
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#05060f",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
