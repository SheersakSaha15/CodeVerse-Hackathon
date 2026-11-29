"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

export type GalleryCategory = "all" | "workspace" | "themes" | "telemetry";

export interface GalleryScreenshot {
  id: string;
  src: string;
  title: string;
  category: Exclude<GalleryCategory, "all">;
  categoryLabel: string;
  description: string;
  highlights: string[];
}

const SCREENSHOTS: GalleryScreenshot[] = [
  {
    id: "assistant-violet-nebula",
    src: "/previews/01-assistant-violet-nebula.jpg",
    title: "Assistant Standby Workspace (Violet Nebula)",
    category: "workspace",
    categoryLabel: "Workspace & Modes",
    description:
      "Main N.O.V.A desktop workspace featuring the holographic 3D orb, local qwen3.5:4b status indicator, quick-action suggestions, and voice/screen-perception composer.",
    highlights: ["Ready & Online (qwen3.5:4b)", "Local Voice Input", "Quick Actions"],
  },
  {
    id: "focus-conversation-mode",
    src: "/previews/07-focus-conversation-mode.jpg",
    title: "Focus Conversation Mode",
    category: "workspace",
    categoryLabel: "Workspace & Modes",
    description:
      "Active local conversation calibrated to the operator's profile, displaying structured responses, prior exchange history toggle, TTS playback, and copy controls.",
    highlights: ["Context-Calibrated Reply", "TTS Audio Playback", "Prior History Collapse"],
  },
  {
    id: "compact-assistant-window",
    src: "/previews/08-compact-assistant-window.jpg",
    title: "Compact Assistant Window",
    category: "workspace",
    categoryLabel: "Workspace & Modes",
    description:
      "Slim side-by-side compact window mode preserving live conversation, theme toggle, screen-capture trigger, and voice input without taking over the screen.",
    highlights: ["Compact Layout", "Screen & Voice Controls", "Expand / Minimize"],
  },
  {
    id: "floating-3d-widget",
    src: "/previews/06-floating-3d-widget.jpg",
    title: "Floating 3D Standby Widget",
    category: "themes",
    categoryLabel: "Themes & 3D Widget",
    description:
      "Always-accessible compact desktop standby widget displaying the animated N.O.V.A 3D orb and quick expand/collapse window controls.",
    highlights: ["N.O.V.A • Standby", "3D Holographic Orb", "Quick Expand"],
  },
  {
    id: "theme-settings-gold-reactor",
    src: "/previews/03-theme-settings-gold-reactor.jpg",
    title: "Appearance Themes & Cursor Reactivity",
    category: "themes",
    categoryLabel: "Themes & 3D Widget",
    description:
      "Settings panel showcasing visual atmosphere themes (Gold Reactor, Arc Cyan, Violet Nebula, Ice Blue) and 3D orb cursor reactivity modes.",
    highlights: ["4 Visual Themes", "Cursor Reactive / Magnetic Follow", "Voice & App Tabs"],
  },
  {
    id: "assistant-gold-reactor",
    src: "/previews/05-assistant-gold-reactor.jpg",
    title: "Assistant Standby Workspace (Gold Reactor)",
    category: "themes",
    categoryLabel: "Themes & 3D Widget",
    description:
      "Full N.O.V.A desktop workspace styled in the Gold Reactor theme with sidebar navigation across Assistant, Sessions, Profile, Integrations, Diagnostics, and Settings.",
    highlights: ["Gold Reactor Theme", "Sidebar Navigation", "Compact Toggle"],
  },
  {
    id: "personal-context-profile",
    src: "/previews/02-personal-context-profile.jpg",
    title: "Personal Context Profile (Arc Cyan)",
    category: "telemetry",
    categoryLabel: "Profile & Diagnostics",
    description:
      "Operator context calibration screen allowing users to configure identity, explanation depth, response style, technical domains, and areas of expertise.",
    highlights: ["Personalization Active", "Explanation Depth", "Technical Domain Tags"],
  },
  {
    id: "system-diagnostics-health",
    src: "/previews/04-system-diagnostics-health.jpg",
    title: "System Diagnostics & Health Telemetry",
    category: "telemetry",
    categoryLabel: "Profile & Diagnostics",
    description:
      "Live subsystem telemetry inspecting local Ollama (127.0.0.1:11434), faster-whisper + Piper TTS voice pipeline, indexed Windows apps, MCP host & DPAPI vault, and M2 perception controls.",
    highlights: ["Ollama Loopback Enforced", "faster-whisper + Piper", "DPAPI Vault & M2 Perception"],
  },
];

const CATEGORIES: Array<{ id: GalleryCategory; label: string }> = [
  { id: "all", label: `All Captures (${SCREENSHOTS.length})` },
  { id: "workspace", label: "Workspace & Modes" },
  { id: "themes", label: "Themes & 3D Widget" },
  { id: "telemetry", label: "Profile & Diagnostics" },
];

export function ProductGallery() {
  const [category, setCategory] = useState<GalleryCategory>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (category === "all") return SCREENSHOTS;
    return SCREENSHOTS.filter((item) => item.category === category);
  }, [category]);

  const activeItem = activeIndex !== null ? filtered[activeIndex] ?? null : null;

  const closeModal = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filtered.length) % filtered.length;
    });
  }, [filtered.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filtered.length;
    });
  }, [filtered.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, closeModal, showPrev, showNext]);

  return (
    <div className="space-y-8">
      {/* Category Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter product screenshots"
        className="flex flex-wrap items-center gap-2"
      >
        {CATEGORIES.map((cat) => {
          const selected = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => {
                setCategory(cat.id);
                setActiveIndex(null);
              }}
              className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                selected
                  ? "border-sky-500/50 bg-sky-500/15 text-sky-200"
                  : "border-slate-800 bg-[#0b101b] text-slate-400 hover:border-slate-700 hover:text-slate-200"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Screenshot Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((item, idx) => (
          <article
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0b101b] transition-colors hover:border-slate-700"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Open full-size view of ${item.title}`}
              className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-800/80 bg-[#05080f] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/85 px-2.5 py-1 text-[11px] font-medium text-slate-200 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-3 w-3 text-sky-400" aria-hidden="true" />
                <span>Inspect</span>
              </span>
            </button>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold tracking-wider text-sky-400 uppercase">
                    {item.categoryLabel}
                  </span>
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                    Actual App Capture
                  </span>
                </div>
                <h2 className="mt-2 text-lg font-semibold text-white">{item.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-800/80 pt-3.5">
                {item.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-slate-800 bg-slate-900/70 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Interactive Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeModal}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-[#090d16] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 px-5 py-3.5">
              <div className="min-w-0">
                <div className="text-[11px] font-semibold tracking-wider text-sky-400 uppercase">
                  {activeItem.categoryLabel} • {activeIndex + 1} / {filtered.length}
                </div>
                <h3 className="truncate text-base font-semibold text-white">
                  {activeItem.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous screenshot"
                  className="rounded-lg border border-slate-700 bg-slate-900 p-2 text-slate-300 hover:bg-slate-800 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next screenshot"
                  className="rounded-lg border border-slate-700 bg-slate-900 p-2 text-slate-300 hover:bg-slate-800 hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close gallery preview"
                  className="rounded-lg border border-slate-700 bg-slate-900 p-2 text-slate-300 hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-1 items-center justify-center overflow-auto bg-[#05080f] p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeItem.src}
                alt={activeItem.title}
                className="max-h-[68vh] w-auto rounded-lg object-contain"
              />
            </div>

            <div className="border-t border-slate-800 bg-[#0b101b] px-5 py-3.5">
              <p className="text-sm text-slate-300">{activeItem.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
