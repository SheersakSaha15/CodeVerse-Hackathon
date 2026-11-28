import React from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Cpu,
  Download,
  Eye,
  Globe,
  Lock,
  Mic,
  Monitor,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import { StatusBadge, StatusKind } from "@/components/StatusBadge";
import { ProductPreview } from "@/components/ProductPreview";
import { NovaCompass3D } from "@/components/NovaCompass3D";

interface FeatureItem {
  title: string;
  status: StatusKind;
  statusLabel?: string;
  description: string;
  bullets: string[];
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  docHref: string;
}

const FEATURES: FeatureItem[] = [
  {
    title: "Local AI Intelligence",
    status: "approved",
    statusLabel: "M1 Approved",
    description:
      "Runs conversations and model routing locally through Ollama via N.O.V.A's intelligence abstraction and ModelManager.",
    bullets: [
      "Ollama-based local inference (qwen3.5:4b default)",
      "Unified model selection and routing layer",
      "Local text conversations without cloud model lock-in",
    ],
    icon: Cpu,
    accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/25",
    docHref: "/docs/user-guide/ai-model-management",
  },
  {
    title: "Voice Interaction",
    status: "implemented",
    statusLabel: "Implemented",
    description:
      "Dedicated local voice runtime pipeline separating speech recognition from local speech synthesis.",
    bullets: [
      "Local speech-to-text via faster-whisper",
      "Local text-to-speech synthesis via Piper TTS",
      "Modular voice runtime architecture",
    ],
    icon: Mic,
    accent: "text-sky-400 bg-sky-500/10 border-sky-500/25",
    docHref: "/docs/user-guide/voice-interaction",
  },
  {
    title: "Desktop Perception",
    status: "implemented",
    statusLabel: "M2 Implemented",
    description:
      "Captures desktop context on Windows so N.O.V.A can understand what you are looking at before responding.",
    bullets: [
      "Active window awareness",
      "Windows OCR text extraction",
      "UI Automation context & screen change detection",
    ],
    icon: Monitor,
    accent: "text-blue-400 bg-blue-500/10 border-blue-500/25",
    docHref: "/docs/user-guide/screen-perception",
  },
  {
    title: "Visual Understanding",
    status: "preview",
    statusLabel: "M2.1 / M2.2 Preview",
    description:
      "Screenshot analysis and live screen viewing powered by Qwen3-VL 8B through Ollama.",
    bullets: [
      "Qwen3-VL 8B multimodal vision support",
      "User-initiated screenshot analysis",
      "Pending security fixes, verification & runtime testing",
    ],
    icon: Eye,
    accent: "text-amber-400 bg-amber-500/10 border-amber-500/25",
    docHref: "/docs/user-guide/vision-analysis",
  },
];

const ROADMAP_ITEMS = [
  {
    milestone: "M3",
    title: "Master Orchestrator",
    description:
      "Top-level planning and coordination layer for decomposing complex multi-step user requests.",
  },
  {
    milestone: "M4",
    title: "Specialist Agents",
    description:
      "Domain-focused sub-agents coordinated by the orchestrator for specialized workflows.",
  },
  {
    milestone: "M5",
    title: "Tool System & MCP",
    description:
      "Structured tool registry and Model Context Protocol (MCP) support with explicit permissions.",
  },
  {
    milestone: "M6",
    title: "Contextual Memory",
    description:
      "Persistent, user-inspectable contextual memory across sessions and tasks.",
  },
  {
    milestone: "M7",
    title: "Controlled Computer Use",
    description:
      "Permission-gated desktop interaction and UI action execution with user oversight.",
  },
  {
    milestone: "M8",
    title: "Advanced Workflows",
    description:
      "Repeatable, multi-step automated desktop workflows built on verified M3–M7 primitives.",
  },
];

export default function HomePage() {
  return (
    <div className="relative">
      {/* HERO SECTION */}
      <section className="nova-hero-glow nova-grid-bg relative border-b border-slate-800/80">
        <div className="mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-5 flex flex-col items-center">
              <div
                className="relative flex items-center justify-center rounded-full border border-sky-500/20 bg-slate-900/40 p-2 shadow-lg shadow-sky-500/10"
                title="Drag to rotate the 3D N.O.V.A emblem"
              >
                <NovaCompass3D size={140} interactive />
              </div>
              <span className="mt-2 text-[11px] font-medium tracking-[0.2em] text-sky-300/90 uppercase">
                Neural Orchestration and Virtual Assistant
              </span>
            </div>

            <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-slate-800 bg-slate-900/80 px-3.5 py-1.5 text-xs text-slate-300">
              <span className="h-2 w-2 rounded-full bg-sky-400" aria-hidden="true" />
              <span>Windows Desktop (Electron + React + TypeScript)</span>
              <span className="text-slate-600" aria-hidden="true">•</span>
              <span className="text-sky-300">M1–M2 Core • M2.1/M2.2 Preview</span>
            </div>

            <h1 className="mt-6 bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl lg:text-6xl">
              Your Desktop. Your AI. Your Control.
            </h1>

            <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
              N.O.V.A (Neural Orchestration and Virtual Assistant) is a local-first AI desktop
              assistant designed to understand your context, work with local intelligence and
              evolve into a powerful agentic workspace.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/download"
                className="inline-flex items-center gap-2.5 rounded-xl bg-sky-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/15 transition-colors hover:bg-sky-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download for Windows</span>
              </Link>
              <Link
                href="/docs"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/75 px-6 py-3.5 text-sm font-semibold text-slate-100 transition-colors hover:border-slate-600 hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <BookOpen className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <span>Explore Documentation</span>
              </Link>
            </div>

            <p className="mt-5 text-xs text-slate-400">
              Models run locally via{" "}
              <Link
                href="/docs/getting-started/installing-local-models"
                className="text-sky-400 underline decoration-sky-400/40 underline-offset-4 hover:text-sky-300"
              >
                Ollama
              </Link>{" "}
              (not bundled in the Windows installer). Autonomous multi-step execution is planned for
              M3–M8 and not yet active.
            </p>
          </div>

          {/* Product Preview */}
          <div className="mx-auto mt-14 max-w-6xl">
            <ProductPreview />
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="border-b border-slate-800/80 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
              Current Capabilities
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Built on local intelligence and Windows perception
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Every capability below is labeled by its actual verification status. Experimental
              vision and live-viewing modules are clearly separated from verified core features.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0b101b] p-6 transition-colors hover:border-slate-700"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${feature.accent}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <StatusBadge
                        status={feature.status}
                        customLabel={feature.statusLabel}
                      />
                    </div>

                    <h3 className="mt-5 text-xl font-semibold text-white">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {feature.description}
                    </p>

                    <ul className="mt-5 space-y-2 text-sm text-slate-300">
                      {feature.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-slate-800/80 pt-4">
                    <Link
                      href={feature.docHref}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 transition-colors hover:text-sky-300"
                    >
                      <span>Read technical guide</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section
        id="how-it-works"
        className="border-b border-slate-800/80 bg-[#090d16] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
              Architecture Flow
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              How N.O.V.A processes requests
            </h2>
            <p className="mt-3 text-base text-slate-400">
              N.O.V.A routes text interactions through its ModelManager and Ollama, while visual
              queries pair Windows perception primitives with local vision inference.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Flow 1: Text & Intelligence */}
            <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-semibold text-white">Local Conversation Flow</h3>
                <StatusBadge status="approved" customLabel="M1 Core" />
              </div>
              <p className="mt-1.5 text-sm text-slate-400">
                Standard text and voice-transcribed queries handled locally via Ollama.
              </p>

              <ol className="mt-6 space-y-3">
                {[
                  {
                    step: "User Input",
                    detail: "Typed prompt or local faster-whisper speech transcription",
                  },
                  {
                    step: "N.O.V.A Intelligence Layer",
                    detail: "Normalizes prompt context and active conversation state",
                  },
                  {
                    step: "Model Manager",
                    detail: "Selects configured local provider and model route",
                  },
                  {
                    step: "Local Ollama Model",
                    detail: "Generates response locally (default: qwen3.5:4b)",
                  },
                ].map((node, idx, arr) => (
                  <li key={node.step} className="flex flex-col items-stretch">
                    <div className="rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3">
                      <div className="text-sm font-semibold text-white">{node.step}</div>
                      <div className="mt-0.5 text-xs text-slate-400">{node.detail}</div>
                    </div>
                    {idx < arr.length - 1 && (
                      <div className="flex justify-center py-1 text-sky-400/70" aria-hidden="true">
                        <ArrowDown className="h-4 w-4" />
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </div>

            {/* Flow 2: Visual & Perception */}
            <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-semibold text-white">Visual &amp; Perception Flow</h3>
                <StatusBadge status="preview" customLabel="M2 + M2.1/M2.2 Preview" />
              </div>
              <p className="mt-1.5 text-sm text-slate-400">
                User-initiated capture grounded with Windows OCR, UI Automation, and vision.
              </p>

              <ol className="mt-6 space-y-3">
                {[
                  {
                    step: "Desktop Capture",
                    detail: "User-initiated screen capture kept in memory (not saved as files)",
                  },
                  {
                    step: "Perception Engine",
                    detail: "Detects active window context and screen state changes",
                  },
                  {
                    step: "OCR / UI Automation",
                    detail: "Extracts structured Windows UI tree and visible text",
                  },
                  {
                    step: "Vision Model",
                    detail: "Routes visual context to qwen3-vl:8b via Ollama (Preview)",
                  },
                  {
                    step: "N.O.V.A Response",
                    detail: "Delivers grounded text or Piper TTS spoken response",
                  },
                ].map((node, idx, arr) => (
                  <li key={node.step} className="flex flex-col items-stretch">
                    <div className="rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-2.5">
                      <div className="text-sm font-semibold text-white">{node.step}</div>
                      <div className="mt-0.5 text-xs text-slate-400">{node.detail}</div>
                    </div>
                    {idx < arr.length - 1 && (
                      <div className="flex justify-center py-1 text-amber-400/70" aria-hidden="true">
                        <ArrowDown className="h-4 w-4" />
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* PRIVACY & CONTROL SECTION */}
      <section id="privacy-overview" className="border-b border-slate-800/80 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
                Privacy &amp; Control
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Local-first does not mean hiding external connections
              </h2>
              <p className="mt-3 text-base text-slate-400">
                Core AI inference and perception run locally on your Windows machine, while optional
                integrations communicate with external services.
              </p>
            </div>
            <Link
              href="/privacy"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800"
            >
              <ShieldCheck className="h-4 w-4 text-sky-400" aria-hidden="true" />
              <span>Read Full Privacy Architecture</span>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">Local Model Inference</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Core text and vision prompts are processed by your locally running Ollama service (
                <code>qwen3.5:4b</code> and <code>qwen3-vl:8b</code> preview).
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/25 bg-sky-500/10 text-sky-400">
                <Monitor className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">Local Desktop Perception</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Screen capture is user-initiated and designed to stay in volatile memory rather than
                being written to disk as persistent screenshot files.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-400">
                <Globe className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">
                External Service Integrations
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                N.O.V.A includes integrations such as web search, weather, and Gmail that communicate
                with external services. The application is{" "}
                <strong className="text-slate-200">not</strong> completely offline when these are
                enabled or invoked.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FUTURE ROADMAP SECTION */}
      <section id="roadmap" className="border-b border-slate-800/80 bg-[#090d16] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-violet-400 uppercase">
                Future Roadmap (M3–M8)
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Planned agentic capabilities
              </h2>
              <p className="mt-3 text-base text-slate-400">
                These milestones represent upcoming engineering phases. They are{" "}
                <strong className="text-slate-200">planned, not implemented</strong> in current
                desktop builds.
              </p>
            </div>
            <Link
              href="/docs/roadmap-and-releases/current-development-status"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800"
            >
              <Workflow className="h-4 w-4 text-violet-400" aria-hidden="true" />
              <span>View Full Milestone Matrix</span>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ROADMAP_ITEMS.map((item) => (
              <div
                key={item.milestone}
                className="rounded-2xl border border-slate-800/90 bg-[#0b101b] p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-violet-300">
                    {item.milestone}
                  </span>
                  <StatusBadge status="planned" />
                </div>
                <h3 className="mt-3 text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900/80 to-[#0b101b] p-8 sm:p-12">
            <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-400">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Get started with N.O.V.A on Windows
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Check release availability, install Ollama alongside local models, and explore the
              architecture and troubleshooting guides.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/download"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Go to Download Center</span>
              </Link>
              <Link
                href="/docs/getting-started/installing-local-models"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-slate-800"
              >
                <span>Ollama &amp; Model Guide</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
