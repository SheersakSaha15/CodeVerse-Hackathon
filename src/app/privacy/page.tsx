import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Cpu,
  Database,
  Eye,
  Globe,
  ShieldAlert,
  Sliders,
} from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata: Metadata = {
  title: "Privacy & Transparency",
  description:
    "Transparent overview of N.O.V.A's local Ollama inference, in-memory screen capture, local storage, external service integrations, and verification status.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="border-b border-slate-800/80 pb-8">
        <p className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
          Privacy &amp; Architecture Transparency
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          How N.O.V.A handles your data
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-300">
          This page documents verified architectural facts about N.O.V.A&apos;s local processing,
          external integrations, and areas still undergoing independent security verification. It
          is a technical transparency reference, not a legal warranty.
        </p>
      </div>

      <div className="mt-10 space-y-8">
        {/* Local Model Architecture */}
        <section className="rounded-2xl border border-slate-800 bg-[#0b101b] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Cpu className="h-5 w-5 text-emerald-400" aria-hidden="true" />
              <h2 className="text-xl font-semibold text-white">
                1. Local Model Architecture &amp; Ollama Connectivity
              </h2>
            </div>
            <StatusBadge status="approved" customLabel="M1 Verified" />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            N.O.V.A&apos;s core AI inference communicates with a locally running{" "}
            <strong className="text-white">Ollama</strong> instance on your Windows machine. Text
            conversations (such as those routed to <code>qwen3.5:4b</code>) and local voice
            processing (<code>faster-whisper</code> for speech-to-text and <code>Piper TTS</code>{" "}
            for speech output) are designed to run on your own hardware without sending your chat
            prompts to a remote LLM vendor.
          </p>
        </section>

        {/* Local Screen Perception & Screenshot Handling */}
        <section className="rounded-2xl border border-slate-800 bg-[#0b101b] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Eye className="h-5 w-5 text-sky-400" aria-hidden="true" />
              <h2 className="text-xl font-semibold text-white">
                2. Local Screen Perception &amp; Screenshot Handling
              </h2>
            </div>
            <StatusBadge status="implemented" customLabel="M2 Implemented" />
          </div>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300">
            <li>
              <strong className="text-white">User-initiated capture:</strong> Screen capture is
              triggered by the user rather than continuous silent background recording.
            </li>
            <li>
              <strong className="text-white">In-memory design:</strong> Captured screen frames are
              designed to remain in volatile memory for perception processing (Windows OCR, UI
              Automation context, and screen change detection) rather than being persisted to disk
              as screenshot image files.
            </li>
          </ul>
        </section>

        {/* External Integrations */}
        <section className="rounded-2xl border border-amber-500/30 bg-amber-500/[0.05] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Globe className="h-5 w-5 text-amber-400" aria-hidden="true" />
              <h2 className="text-xl font-semibold text-white">
                3. External Service Integrations (Not Completely Offline)
              </h2>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            While core model inference is local, N.O.V.A includes integrations that communicate with
            external network services, including:
          </p>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-300">
            <li>• Web search queries</li>
            <li>• Weather lookups</li>
            <li>• MCP external tool servers (when configured)</li>
            <li>• Gmail integration</li>
          </ul>
          <p className="mt-3 text-sm leading-relaxed text-amber-200/90">
            Because of these integrations, N.O.V.A does <strong>not</strong> claim zero external data
            transmission or 100% offline operation across all features. Whenever an external
            integration is configured and used, relevant request data leaves your device to reach
            that service.
          </p>
        </section>

        {/* What Users Control & Local Storage */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-6">
            <div className="flex items-center gap-2.5">
              <Sliders className="h-5 w-5 text-sky-400" aria-hidden="true" />
              <h2 className="text-lg font-semibold text-white">4. What You Control</h2>
            </div>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-300">
              <li>• Which local models are pulled and selected in Ollama</li>
              <li>• When screen capture or perception queries are initiated</li>
              <li>• Whether voice input/output is enabled</li>
              <li>• Whether external service integrations are connected or used</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-6">
            <div className="flex items-center gap-2.5">
              <Database className="h-5 w-5 text-sky-400" aria-hidden="true" />
              <h2 className="text-lg font-semibold text-white">5. Local Storage</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Application configuration, model preferences, and local Electron app state reside on
              your Windows system. Ollama stores downloaded model weights in its local model
              directory. Long-term contextual memory (M6) is{" "}
              <strong className="text-white">planned</strong> and not yet implemented.
            </p>
          </div>
        </section>

        {/* Unverified Behaviors */}
        <section className="rounded-2xl border border-rose-500/30 bg-rose-500/[0.05] p-6">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="h-5 w-5 text-rose-400" aria-hidden="true" />
            <h2 className="text-xl font-semibold text-white">
              6. Current Verification &amp; Release Scope
            </h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            In accordance with N.O.V.A&apos;s verified engineering milestones:
          </p>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-300">
            <li className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>
                <strong className="text-white">M0–M3.5 Backend Completed:</strong> Intelligence
                abstraction, desktop perception, validated task planning, sequential specialist
                agents, <code>ResponseSynthesizer</code>, <code>ChatService</code> integration,
                conversation persistence, and request-scoped cancellation are verified across{" "}
                <strong>407 tests in 36 files</strong> (Vitest).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
              <span>
                <strong className="text-white">Packaged GUI &amp; M3.6/M4 Pending:</strong> Packaged
                Windows GUI acceptance testing, M3.6 frontend/onboarding, and M4 installer validation
                remain pending prior to public release. <code>CodingAgent</code> is currently
                deferred, and <code>Qwen3-VL 8B</code> is computationally expensive on CPU.
              </span>
            </li>
          </ul>
          <p className="mt-4 text-sm text-slate-400">
            For detailed security documentation, read{" "}
            <Link
              href="/docs/privacy-and-security/security-architecture"
              className="text-sky-400 underline decoration-sky-400/40 underline-offset-4 hover:text-sky-300"
            >
              Security Architecture
            </Link>{" "}
            and{" "}
            <Link
              href="/docs/privacy-and-security/known-limitations"
              className="text-sky-400 underline decoration-sky-400/40 underline-offset-4 hover:text-sky-300"
            >
              Known Limitations
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
