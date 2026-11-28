import type { ReactNode } from "react";

export function PageIntro({
  eyebrow,
  title,
  subtitle,
  aside,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  aside?: ReactNode;
}) {
  return (
    <div className="container-wide pb-10 pt-32 sm:pt-36">
      <div className="flex flex-col gap-5 border-b border-white/[0.08] pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-3xl">
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-violet-400/80 to-transparent" />
            <span className="eyebrow">{eyebrow}</span>
          </div>
          <h1 className="section-title text-balance">{title}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/50 sm:text-[0.95rem]">
            {subtitle}
          </p>
        </div>
        {aside ? <div className="shrink-0">{aside}</div> : null}
      </div>
    </div>
  );
}
