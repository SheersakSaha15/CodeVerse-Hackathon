"use client";

import React from "react";
import { NovaCompass3D } from "./NovaCompass3D";

interface NovaLogoProps {
  className?: string;
  showWordmark?: boolean;
  showSubtitle?: boolean;
  size?: "sm" | "md" | "lg";
}

export function NovaLogo({
  className = "",
  showWordmark = true,
  showSubtitle = false,
  size = "md",
}: NovaLogoProps) {
  const canvasSize = size === "sm" ? 30 : size === "lg" ? 46 : 36;
  const textSize =
    size === "sm" ? "text-base" : size === "lg" ? "text-xl" : "text-lg";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <NovaCompass3D size={canvasSize} />
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className={`font-semibold tracking-[0.18em] text-slate-100 ${textSize}`}>
            N.O.V.A
          </span>
          {showSubtitle && (
            <span className="mt-1 text-[10px] font-medium tracking-wider text-slate-400">
              Neural Orchestration &amp; Virtual Assistant
            </span>
          )}
        </span>
      )}
    </span>
  );
}
