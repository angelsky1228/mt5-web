"use client";

import { IconCopy } from "@tabler/icons-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Tooltip } from "@/components/ui/Tooltip";
import { cn } from "@/lib/cn";

type Props = {
  value: string;
  /** Optional label shown before the truncated value (e.g. "Ref:", "Reference Number:"). */
  prefix?: string;
  className?: string;
  /** Tailwind max-width class for the truncated text span. */
  maxWidthClass?: string;
};

export function CopyableTruncatedText({
  value,
  prefix,
  className,
  maxWidthClass = "max-w-[160px]",
}: Props) {
  const trimmed = value?.trim() ?? "";
  if (!trimmed) return null;

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(trimmed);
      toast.success("Copied");
    } catch {
      toast.error("Copy failed");
    }
  };

  return (
    <div className={cn("inline-flex items-center gap-0.5 max-w-full", className)}>
      {prefix ? (
        <span className="shrink-0 text-[10px] text-slate-400">{prefix}</span>
      ) : null}
      <Tooltip label={trimmed}>
        <span
          tabIndex={0}
          className={cn(
            "truncate font-mono text-[10px] text-slate-400 cursor-default outline-none",
            maxWidthClass,
          )}
        >
          {trimmed}
        </span>
      </Tooltip>
      <Button
        type="button"
        variant="ghost"
        size="icon-xs"
        className="print:hidden shrink-0 text-slate-400 hover:text-slate-700"
        aria-label="Copy to clipboard"
        title="Copy"
        onClick={handleCopy}
      >
        <IconCopy className="h-3 w-3" />
      </Button>
    </div>
  );
}
