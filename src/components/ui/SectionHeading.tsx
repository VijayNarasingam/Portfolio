import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  action,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  action?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between",
        align === "center" && "sm:flex-col sm:items-center sm:text-center",
        className,
      )}
    >
      <div className={cn("max-w-3xl", align === "center" && "mx-auto")}>
        {eyebrow ? (
          <div className={cn("mb-3 flex items-center gap-3", align === "center" && "justify-center")}>
            <span className="h-px w-8 bg-gradient-to-r from-violet-400/80 to-transparent" />
            <span className="eyebrow">{eyebrow}</span>
          </div>
        ) : null}
        <h2 className="section-title text-balance">{title}</h2>
        {subtitle ? (
          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-[0.95rem]">
            {subtitle}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
