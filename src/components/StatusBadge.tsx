import React from "react";

export type StatusKind =
  | "approved"
  | "implemented"
  | "preview"
  | "planned"
  | "published"
  | "coming-soon";

const STATUS_STYLES: Record<
  StatusKind,
  { label: string; dot: string; wrapper: string }
> = {
  approved: {
    label: "Approved",
    dot: "bg-emerald-400",
    wrapper: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  },
  implemented: {
    label: "Implemented",
    dot: "bg-sky-400",
    wrapper: "border-sky-500/30 bg-sky-500/10 text-sky-300",
  },
  preview: {
    label: "Preview / Experimental",
    dot: "bg-amber-400",
    wrapper: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  },
  planned: {
    label: "Planned",
    dot: "bg-violet-400",
    wrapper: "border-violet-500/30 bg-violet-500/10 text-violet-300",
  },
  published: {
    label: "Latest Release",
    dot: "bg-emerald-400",
    wrapper: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  },
  "coming-soon": {
    label: "Pre-release / Coming Soon",
    dot: "bg-slate-400",
    wrapper: "border-slate-600/50 bg-slate-800/70 text-slate-300",
  },
};

interface StatusBadgeProps {
  status: StatusKind;
  customLabel?: string;
  className?: string;
}

export function StatusBadge({
  status,
  customLabel,
  className = "",
}: StatusBadgeProps) {
  const style = STATUS_STYLES[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wide ${style.wrapper} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
      <span>{customLabel ?? style.label}</span>
    </span>
  );
}
