"use client";

import React, { useState } from "react";
import { Cpu, Eye, Image as ImageIcon, Mic, Monitor, ShieldAlert } from "lucide-react";
import { StatusBadge } from "./StatusBadge";

type PreviewTab = "workspace" | "models" | "vision";

/**
 * Replaceable Product Preview Component.
 * When genuine N.O.V.A desktop screenshots are available, place them in /public/previews/
 * and render <Image /> inside the preview frame while keeping the honest captioning.
 */
export function ProductPreview() {
  const [activeTab, setActiveTab] = useState<PreviewTab>("workspace");

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0b101b] shadow-2xl shadow-sky-950/20">
      {/* Honest placeholder header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 bg-slate-900/75 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
          </div>
          <span className="font-mono text-xs text-slate-400">
            N.O.V.A Desktop — Preview Placeholder (Electron + React)
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800/90 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
            <ImageIcon className="h-3 w-3 text-sky-400" aria-hidden="true" />
            Replaceable screenshot slot
          </span>
        </div>
      </div>

      {/* Interactive view selector */}
      <div
        role="tablist"
        aria-label="N.O.V.A desktop preview perspectives"
        className="flex flex-wrap gap-1.5 border-b border-slate-800/70 bg-[#090d16] px-4 py-2.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "workspace"}
          onClick={() => setActiveTab("workspace")}
          className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
            activeTab === "workspace"
              ? "bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/40"
              : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
          }`}
        >
          <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Assistant &amp; Perception</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "models"}
          onClick={() => setActiveTab("models")}
          className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
            activeTab === "models"
              ? "bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/40"
              : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
          }`}
        >
          <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Model Manager (M1)</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "vision"}
          onClick={() => setActiveTab("vision")}
          className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
            activeTab === "vision"
              ? "bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/40"
              : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
          }`}
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Live View &amp; Vision (Preview)</span>
        </button>
      </div>

      {/* Schematic preview surface */}
      <div className="grid grid-cols-1 gap-6 p-5 lg:grid-cols-12 lg:p-6">
        {/* Left sidebar representation */}
        <div className="rounded-xl border border-slate-800/90 bg-[#080c14] p-4 lg:col-span-4">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <span className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
              Runtime Modules
            </span>
            <span className="font-mono text-[11px] text-slate-500">Windows</span>
          </div>
          <ul className="mt-3 space-y-2.5 text-xs">
            <li className="flex items-center justify-between rounded-lg border border-slate-800/70 bg-slate-900/50 px-3 py-2">
              <span className="text-slate-200">Ollama Provider</span>
              <StatusBadge status="approved" customLabel="M1" />
            </li>
            <li className="flex items-center justify-between rounded-lg border border-slate-800/70 bg-slate-900/50 px-3 py-2">
              <span className="text-slate-200">Perception Engine</span>
              <StatusBadge status="implemented" customLabel="M2" />
            </li>
            <li className="flex items-center justify-between rounded-lg border border-slate-800/70 bg-slate-900/50 px-3 py-2">
              <span className="text-slate-200">Voice (Whisper + Piper)</span>
              <StatusBadge status="implemented" customLabel="Runtime" />
            </li>
            <li className="flex items-center justify-between rounded-lg border border-slate-800/70 bg-slate-900/50 px-3 py-2">
              <span className="text-slate-200">Live Screen &amp; Qwen3-VL</span>
              <StatusBadge status="preview" customLabel="M2.1/2.2" />
            </li>
          </ul>
          <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
            Schematic placeholder illustrating N.O.V.A&apos;s module layout — not a live captured
            screenshot. Drop real PNG/WebP captures in{" "}
            <code className="text-slate-400">public/previews/</code> when ready.
          </p>
        </div>

        {/* Main schematic viewport */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#080c14] p-5 lg:col-span-8">
          {activeTab === "workspace" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Local Context &amp; Desktop Perception View
                  </h3>
                  <p className="text-xs text-slate-400">
                    Combines active window metadata, Windows OCR, and UI Automation context for
                    local prompt grounding.
                  </p>
                </div>
                <StatusBadge status="implemented" />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-3.5">
                  <div className="text-[11px] font-medium tracking-wider text-sky-400 uppercase">
                    Perception Input
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Active window detection, Windows OCR text extraction, UI Automation tree
                    context, and screen-change signals stay in local memory.
                  </p>
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium tracking-wider text-violet-400 uppercase">
                    <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Voice Runtime</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Local speech-to-text powered by <code>faster-whisper</code> and local spoken
                    responses via <code>Piper TTS</code>.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "models" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Intelligence Abstraction &amp; Model Manager (M1)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Connects to your local Ollama daemon to route requests to installed models.
                  </p>
                </div>
                <StatusBadge status="approved" />
              </div>

              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/50 px-3.5 py-2.5 text-xs">
                  <div>
                    <span className="font-mono font-semibold text-sky-300">qwen3.5:4b</span>
                    <span className="ml-2 text-slate-400">Default local text model (Ollama)</span>
                  </div>
                  <StatusBadge status="approved" customLabel="Default Text" />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/50 px-3.5 py-2.5 text-xs">
                  <div>
                    <span className="font-mono font-semibold text-amber-300">qwen3-vl:8b</span>
                    <span className="ml-2 text-slate-400">
                      Multimodal vision model (Ollama)
                    </span>
                  </div>
                  <StatusBadge status="preview" customLabel="Preview / Unverified" />
                </div>
              </div>
            </div>
          )}

          {activeTab === "vision" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Live Screen Viewing &amp; Vision Intelligence (M2.1 / M2.2)
                  </h3>
                  <p className="text-xs text-slate-400">
                    User-initiated capture routed to perception and local vision inference.
                  </p>
                </div>
                <StatusBadge status="preview" />
              </div>

              <div className="rounded-lg border border-amber-500/30 bg-amber-500/[0.06] p-3.5 text-xs leading-relaxed text-amber-200/90">
                <div className="flex items-start gap-2.5">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  <div>
                    <strong className="font-semibold text-amber-100">
                      Verification Pending:
                    </strong>{" "}
                    M2.1 live screen viewing is awaiting independent verification and manual
                    acceptance. M2.2 <code>qwen3-vl:8b</code> integration is awaiting security
                    corrections, verification, and local-model runtime testing.
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3 text-[11px] text-slate-500">
            <span>Architecture schematic placeholder — replace with real Electron captures</span>
            <span className="font-mono">release/win-unpacked/N.O.V.A.exe</span>
          </div>
        </div>
      </div>
    </div>
  );
}
