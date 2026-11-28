import { PageTransition } from "@/components/site/motion/PageTransition";

export default function SiteTemplate({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
