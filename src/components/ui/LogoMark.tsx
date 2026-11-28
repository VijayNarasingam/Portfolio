import { cn } from "@/lib/utils";

export function LogoMark({
  initials,
  className,
  size = "md",
}: {
  initials: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizeClass =
    size === "sm" ? "h-9 w-9 rounded-xl text-[0.7rem]" : size === "lg" ? "h-14 w-14 rounded-2xl text-lg" : "h-11 w-11 rounded-2xl text-sm";

  return (
    <span
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden border border-white/15 bg-gradient-to-br from-violet-500 via-indigo-500 to-sky-500 font-display font-extrabold tracking-[-0.08em] text-white shadow-[0_10px_30px_rgba(99,102,241,0.3)]",
        sizeClass,
        className,
      )}
      aria-hidden="true"
    >
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_28%_18%,rgba(255,255,255,0.4),transparent_42%)]" />
      <span className="relative pt-0.5">{initials || "VN"}</span>
    </span>
  );
}
