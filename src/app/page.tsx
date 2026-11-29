import React from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Cpu,
  Download,
  Eye,
  FlaskConical,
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
    title: "Desktop Intelligence & Vision",
    status: "implemented",
    statusLabel: "M2–M2.2 Implemented",
    description:
      "Understands user-authorized desktop context using Windows screen capture, OCR, UI Automation, and local vision models.",
    bullets: [
      "User-authorized screen capture (kept in memory)",
      "Windows OCR text extraction & UI Automation context",
      "Qwen3-VL 8B local vision pipeline (CPU-heavy without dGPU)",
    ],
    icon: Eye,
    accent: "text-sky-400 bg-sky-500/10 border-sky-500/25",
    docHref: "/docs/user-guide/screen-perception",
  },
  {
    title: "Intelligent Agent Orchestration",
    status: "implemented",
    statusLabel: "M3.5 Implemented",
    description:
      "MasterOrchestrator classifies intent, builds validated plans, and executes specialist agents sequentially with deterministic fallback.",
    bullets: [
      "Validated task planning & sequential specialist execution",
      "VisionAgent, DesktopContextAgent & ResearchAgent",
      "Transparent partial-result handling (CodingAgent deferred)",
    ],
    icon: Workflow,
    accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/25",
    docHref: "/docs/developer-documentation/master-orchestrator-and-planning",
  },
  {
    title: "Response Synthesis & Chat",
    status: "implemented",
    statusLabel: "M3.5 Implemented",
    description:
      "Connects multi-agent orchestration directly to ChatService with transparent status reporting and conversation persistence.",
    bullets: [
      "ResponseSynthesizer merges outputs with explicit warnings",
      "ChatService integration & conversation persistence",
      "Request-scoped cancellation and honest failure states",
    ],
    icon: Cpu,
    accent: "text-blue-400 bg-blue-500/10 border-blue-500/25",
    docHref: "/docs/developer-documentation/response-synthesizer-and-chat-service",
  },
  {
    title: "Local AI & Voice Foundation",
    status: "approved",
    statusLabel: "Foundation + M3.6 Next",
    description:
      "Local Ollama model routing paired with faster-whisper speech recognition and Piper text-to-speech inside an Electron architecture.",
    bullets: [
      "Ollama local inference (qwen3.5:4b default text model)",
      "faster-whisper STT & Piper TTS voice runtime foundation",
      "Composer-level STT & Ollama onboarding arriving in M3.6",
    ],
    icon: Mic,
    accent: "text-violet-400 bg-violet-500/10 border-violet-500/25",
    docHref: "/docs/user-guide/voice-interaction",
  },
];

const ROADMAP_ITEMS: Array<{
  milestone: string;
  title: string;
  status: StatusKind;
  statusLabel: string;
  description: string;
}> = [
  {
    milestone: "M0–M3.5",
    title: "Backend, Perception & Orchestration",
    status: "approved",
    statusLabel: "Completed (Backend)",
    description:
      "Intelligence abstraction, desktop perception & vision, MasterOrchestrator, specialist agents, ResponseSynthesizer, ChatService integration, and 407 passing backend tests across 36 files.",
  },
  {
    milestone: "M3.6",
    title: "N.O.V.A Frontend & Onboarding",
    status: "planned",
    statusLabel: "Next / In Progress",
    description:
      "Dedicated N.O.V.A desktop UI, 3D floating widget, full desktop rebranding, composer-level speech-to-text, first-launch registration, and guided Ollama onboarding.",
  },
  {
    milestone: "M4",
    title: "Installer Validation & Distribution",
    status: "planned",
    statusLabel: "Planned",
    description:
      "Packaged Windows GUI acceptance testing, installer verification (NOVA-Setup.exe & NOVA-Portable.exe), and public website release distribution.",
  },
  {
    milestone: "M5",
    title: "Advanced Voice Evaluation",
    status: "planned",
    statusLabel: "Planned",
    description:
      "End-to-end voice interaction tuning, latency evaluation, and conversational speech workflows.",
  },
  {
    milestone: "M6",
    title: "Contextual Memory",
    status: "planned",
    statusLabel: "Planned",
    description:
      "Structured, user-inspectable long-term memory across desktop sessions and tasks.",
  },
  {
    milestone: "M7",
    title: "Controlled Computer Use",
    status: "planned",
    statusLabel: "Planned",
    description:
      "Permission-gated desktop interaction and multi-step execution with explicit human approval.",
  },
];

export default function HomePage() {
  return (
    <div className="relative">
      {/* HERO SECTION */}
      <section className="nova-hero-glow nova-grid-bg relative border-b border-slate-800/80">
        <div className="mx-auto max-w-7xl px-4 pt-14 pb-20 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8">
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
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              <span>Windows Desktop (Electron + React + TypeScript)</span>
              <span className="text-slate-600" aria-hidden="true">•</span>
              <span className="text-sky-300">M0–M3.5 Backend Complete • M3.6 UI Next</span>
            </div>

            <h1 className="mt-6 bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl lg:text-6xl">
              Your Desktop. Your AI. Your Control.
            </h1>

            <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
              N.O.V.A (Neural Orchestration and Virtual Assistant) is a local-first AI desktop
              assistant that brings conversational intelligence, user-authorized desktop perception,
              and specialist-agent orchestration into one transparent Windows environment.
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
              (not bundled in the Windows installer). Public installer distribution is scheduled for
              M4 following M3.6 frontend integration.
            </p>
          </div>

          {/* Product Preview */}
          <div className="mx-auto mt-14 max-w-6xl space-y-4">
            <ProductPreview />
            <div className="flex justify-center">
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/75 px-4 py-2 text-xs font-medium text-sky-300 transition-colors hover:border-sky-500/40 hover:bg-slate-800 hover:text-sky-200 sm:text-sm"
              >
                <span>See 8 real captures of the running N.O.V.A desktop app in the Product Gallery</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="border-b border-slate-800/80 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
              Capabilities &amp; Architecture
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              From local perception to orchestrated execution
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Every capability is labeled with its verified M0–M3.5 engineering status, separating
              completed backend orchestration from upcoming M3.6 UI and M4 release work.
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
              How It Works (M3.5 Pipeline)
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Transparent Input &rarr; Process &rarr; Output execution
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Instead of guessing from raw chat alone, N.O.V.A routes supported requests through a
              validated orchestration pipeline with explicit fallback and execution status.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Flow 1: M3.5 Orchestration Pipeline */}
            <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-semibold text-white">
                  Orchestrated Execution Pipeline
                </h3>
                <StatusBadge status="implemented" customLabel="M3.5 Complete" />
              </div>
              <p className="mt-1.5 text-sm text-slate-400">
                End-to-end backend lifecycle integrated with ChatService.
              </p>

              <ol className="mt-6 space-y-3">
                {[
                  {
                    step: "01 — Input",
                    detail:
                      "User message + optional user-authorized screen capture + active desktop context",
                  },
                  {
                    step: "02 — Intent & Validated Planning",
                    detail:
                      "Classifies intent and generates a validated execution plan in MasterOrchestrator",
                  },
                  {
                    step: "03 — Sequential Specialist Agents",
                    detail:
                      "Coordinates VisionAgent, DesktopContextAgent, and ResearchAgent with cancellation support",
                  },
                  {
                    step: "04 — ResponseSynthesizer & Output",
                    detail:
                      "Returns coherent answer, warnings, explicit execution status, and persisted history",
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

            {/* Flow 2: Visual Perception & Engineering Evidence */}
            <div className="flex flex-col justify-between gap-6">
              <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white">
                    Perception &amp; Vision Pipeline
                  </h3>
                  <StatusBadge status="implemented" customLabel="M2–M2.2" />
                </div>
                <p className="mt-1.5 text-sm text-slate-400">
                  User-initiated desktop capture grounded with Windows-native APIs and local vision.
                </p>

                <div className="mt-5 space-y-2.5 text-xs text-slate-300">
                  <div className="rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-2.5">
                    <strong className="text-white">Desktop Capture:</strong> Triggered explicitly by
                    the user and kept in volatile memory.
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-2.5">
                    <strong className="text-white">OCR &amp; UI Automation:</strong> Extracts text
                    and structured Windows control context.
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-2.5">
                    <strong className="text-white">Qwen3-VL 8B / VisionAgent:</strong> Analyzes
                    visual context via local Ollama (CPU-intensive without a dedicated GPU).
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.04] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <FlaskConical className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                    <h3 className="text-base font-semibold text-white">
                      M3.5 Engineering Verification Snapshot
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-semibold text-emerald-300">
                    407 tests / 36 files
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                  The completed M3.5 backend is verified by <strong>407 automated tests across 36
                  files</strong> (Vitest), including deterministic fallback and partial-result
                  handling. This reflects backend verification—packaged GUI acceptance (M4) and
                  M3.6 frontend integration remain ahead.
                </p>
              </div>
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
                Core AI inference and desktop perception run locally on Windows, while optional
                integrations communicate externally when configured and invoked.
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
                <code>qwen3.5:4b</code> and <code>qwen3-vl:8b</code>).
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/25 bg-sky-500/10 text-sky-400">
                <Monitor className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">User-Authorized Perception</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Screen capture is explicitly initiated by the user and stays in volatile memory
                rather than being persisted to disk as screenshot files.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-400">
                <Globe className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">
                External Integrations &amp; Honest Status
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Integrations including web search, weather, MCP, and Gmail communicate externally
                when enabled. N.O.V.A is <strong className="text-slate-200">not</strong> completely
                offline when those are used.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ROADMAP SECTION */}
      <section id="roadmap" className="border-b border-slate-800/80 bg-[#090d16] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-violet-400 uppercase">
                Development Roadmap (M0–M7)
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Completed M3.5 backend, building toward public release
              </h2>
              <p className="mt-3 text-base text-slate-400">
                With M0–M3.5 orchestration complete on the backend, current engineering focuses on{" "}
                <strong className="text-slate-200">M3.6</strong> desktop UI &amp; onboarding and{" "}
                <strong className="text-slate-200">M4</strong> installer validation.
              </p>
            </div>
            <Link
              href="/docs/roadmap-and-releases/current-development-status"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800"
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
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
                  <span className="font-mono text-xs font-semibold text-sky-300">
                    {item.milestone}
                  </span>
                  <StatusBadge status={item.status} customLabel={item.statusLabel} />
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
              Review M4 release availability, install Ollama alongside local models, and explore the
              orchestration architecture and troubleshooting guides.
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
