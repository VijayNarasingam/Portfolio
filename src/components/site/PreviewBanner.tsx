import { Eye } from "lucide-react";

export function PreviewBanner({ preview }: { preview: boolean }) {
  if (!preview) return null;

  return (
    <div className="preview-banner fixed inset-x-0 bottom-4 z-[65] flex justify-center px-4 no-print">
      <div className="flex max-w-full items-center gap-3 rounded-full border border-amber-300/25 bg-[#1c1608]/90 px-4 py-2.5 text-[0.72rem] text-amber-100 shadow-[0_18px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl">
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-amber-300/15">
          <Eye className="h-3.5 w-3.5 text-amber-200" />
        </span>
        <span className="truncate">
          <strong className="font-semibold">Preview mode</strong>
          <span className="hidden text-amber-100/60 sm:inline"> — showing draft content</span>
        </span>
        <a
          href="/api/admin/preview/stop"
          className="ml-1 shrink-0 rounded-full border border-amber-200/20 px-3 py-1 text-[0.66rem] font-bold text-amber-100 transition-colors hover:bg-amber-200/10"
        >
          Exit preview
        </a>
      </div>
    </div>
  );
}
