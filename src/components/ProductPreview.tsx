"use client";

import React, { useState } from "react";
import { Cpu, Image as ImageIcon, Layers, Mic, ShieldAlert, Workflow } from "lucide-react";
import { StatusBadge } from "./StatusBadge";

type PreviewTab = "orchestration" | "models" | "m36";

/**
 * Replaceable Product Preview Component.
 * When genuine N.O.V.A desktop screenshots are available, place them in /public/previews/
 * and render <Image /> inside the preview frame while keeping the honest captioning.
 */
export function ProductPreview() {
  const [activeTab, setActiveTab] = useState<PreviewTab>("orchestration");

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
            N.O.V.A Desktop — Architecture &amp; Workspace Preview (Electron + React)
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
          aria-selected={activeTab === "orchestration"}
          onClick={() => setActiveTab("orchestration")}
          className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
            activeTab === "orchestration"
              ? "bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/40"
              : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
          }`}
        >
          <Workflow className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Orchestration &amp; Perception (M3.5)</span>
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
          <span>Models &amp; Voice Foundation</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "m36"}
          onClick={() => setActiveTab("m36")}
          className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
            activeTab === "m36"
              ? "bg-violet-500/15 text-violet-300 ring-1 ring-violet-500/40"
              : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
          }`}
        >
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          <span>M3.6 Desktop UI &amp; Onboarding</span>
        </button>
      </div>

      {/* Schematic preview surface */}
      <div className="grid grid-cols-1 gap-6 p-5 lg:grid-cols-12 lg:p-6">
        {/* Left sidebar representation */}
        <div className="rounded-xl border border-slate-800/90 bg-[#080c14] p-4 lg:col-span-4">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <span className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
              System Modules
            </span>
            <span className="font-mono text-[11px] text-slate-500">M0–M3.5</span>
          </div>
          <ul className="mt-3 space-y-2.5 text-xs">
            <li className="flex items-center justify-between rounded-lg border border-slate-800/70 bg-slate-900/50 px-3 py-2">
              <span className="text-slate-200">ModelManager &amp; Ollama</span>
              <StatusBadge status="approved" customLabel="M1" />
            </li>
            <li className="flex items-center justify-between rounded-lg border border-slate-800/70 bg-slate-900/50 px-3 py-2">
              <span className="text-slate-200">Perception &amp; Vision</span>
              <StatusBadge status="implemented" customLabel="M2–M2.2" />
            </li>
            <li className="flex items-center justify-between rounded-lg border border-slate-800/70 bg-slate-900/50 px-3 py-2">
              <span className="text-slate-200">Orchestrator &amp; ChatService</span>
              <StatusBadge status="implemented" customLabel="M3.5" />
            </li>
            <li className="flex items-center justify-between rounded-lg border border-slate-800/70 bg-slate-900/50 px-3 py-2">
              <span className="text-slate-200">N.O.V.A UI &amp; 3D Widget</span>
              <StatusBadge status="planned" customLabel="M3.6 Next" />
            </li>
          </ul>
          <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
            Schematic placeholder illustrating N.O.V.A&apos;s M3.5 backend architecture — not a
            packaged GUI capture. Drop real captures in{" "}
            <code className="text-slate-400">public/previews/</code> after M3.6/M4 UI acceptance.
          </p>
        </div>

        {/* Main schematic viewport */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#080c14] p-5 lg:col-span-8">
          {activeTab === "orchestration" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Validated Task Planning &amp; Specialist Agents (M3.5)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Routes supported requests through MasterOrchestrator, sequential specialist
                    agents, ResponseSynthesizer, and ChatService persistence.
                  </p>
                </div>
                <StatusBadge status="implemented" customLabel="M3.5 Complete" />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-3.5">
                  <div className="text-[11px] font-medium tracking-wider text-sky-400 uppercase">
                    Active Specialist Agents
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    <code>VisionAgent</code>, <code>DesktopContextAgent</code>, and{" "}
                    <code>ResearchAgent</code> execute sequentially with partial-result handling and
                    request-scoped cancellation.
                  </p>
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-3.5">
                  <div className="text-[11px] font-medium tracking-wider text-amber-400 uppercase">
                    Deterministic Fallback
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Preserves honest execution reporting — never claims task completion when a step
                    fails or remains deferred (<code>CodingAgent</code> is currently deferred).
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
                    Local Ollama Models &amp; Voice Foundation
                  </h3>
                  <p className="text-xs text-slate-400">
                    Modular intelligence routing with local speech recognition and speech synthesis.
                  </p>
                </div>
                <StatusBadge status="approved" customLabel="Foundation" />
              </div>

              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/50 px-3.5 py-2.5 text-xs">
                  <div>
                    <span className="font-mono font-semibold text-sky-300">qwen3.5:4b</span>
                    <span className="ml-2 text-slate-400">Default local text model (Ollama)</span>
                  </div>
                  <StatusBadge status="approved" customLabel="Text" />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/50 px-3.5 py-2.5 text-xs">
                  <div>
                    <span className="font-mono font-semibold text-amber-300">qwen3-vl:8b</span>
                    <span className="ml-2 text-slate-400">
                      Vision pipeline model (CPU-heavy without dGPU)
                    </span>
                  </div>
                  <StatusBadge status="implemented" customLabel="Vision" />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/50 px-3.5 py-2.5 text-xs">
                  <div className="flex items-center gap-2">
                    <Mic className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                    <span className="text-slate-300">
                      <code>faster-whisper</code> + <code>Piper TTS</code> (composer STT UX in M3.6)
                    </span>
                  </div>
                  <StatusBadge status="implemented" customLabel="Voice Base" />
                </div>
              </div>
            </div>
          )}

          {activeTab === "m36" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    N.O.V.A Frontend, 3D Widget &amp; Onboarding (M3.6)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Upcoming desktop experience connecting the completed M3.5 backend to the new
                    N.O.V.A interface.
                  </p>
                </div>
                <StatusBadge status="planned" customLabel="M3.6 Next" />
              </div>

              <div className="rounded-lg border border-violet-500/30 bg-violet-500/[0.06] p-3.5 text-xs leading-relaxed text-slate-300">
                <div className="flex items-start gap-2.5">
                  <ShieldAlert
                    className="mt-0.5 h-4 w-4 shrink-0 text-violet-400"
                    aria-hidden="true"
                  />
                  <div>
                    <strong className="font-semibold text-white">Planned for M3.6 &amp; M4:</strong>{" "}
                    The new N.O.V.A desktop UI, interactive 3D floating widget, full AURA → N.O.V.A
                    rebranding, composer-level STT, first-launch registration, and Ollama onboarding
                    belong to <strong>M3.6</strong>, followed by installer validation and public
                    distribution in <strong>M4</strong>.
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3 text-[11px] text-slate-500">
            <span>M3.5 backend snapshot: 407 tests across 36 files (Vitest)</span>
            <span className="font-mono">Packaged GUI acceptance pending (M4)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
