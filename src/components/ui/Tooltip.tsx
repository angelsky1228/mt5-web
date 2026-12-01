"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

type Props = {
  label: string;
  children: React.ReactNode;
  /** Allow long labels (e.g. UTR) to wrap instead of clipping. */
  className?: string;
};

export function Tooltip({ label, children, className }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <span
      className="relative inline-flex max-w-full"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      {open ? (
        <span
          role="tooltip"
          className={cn(
            "absolute bottom-full left-1/2 z-50 mb-1.5 -translate-x-1/2 rounded bg-foreground px-2 py-1 text-xs text-white shadow-sm",
            "max-w-xs break-all whitespace-normal text-left leading-snug",
            className,
          )}
        >
          {label}
        </span>
      ) : null}
    </span>
  );
}
