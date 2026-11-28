export interface SiteConfig {
  name: string;
  fullName: string;
  tagline: string;
  description: string;
  siteUrl: string;
  githubOwner: string | null;
  githubRepo: string | null;
  githubUrl: string | null;
  supportUrl: string | null;
  supportEmail: string | null;
  expectedArtifacts: {
    installer: string;
    portable: string;
    unpackagedRef: string;
  };
  models: {
    defaultText: string;
    visionPreview: string;
  };
}

function normalizeOptional(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : null;
}

function resolveSiteUrl(): string {
  const raw = normalizeOptional(process.env.NEXT_PUBLIC_SITE_URL);
  if (!raw) return "http://localhost:3000";
  return raw.replace(/\/+$/, "");
}

const githubOwner = normalizeOptional(process.env.NEXT_PUBLIC_GITHUB_OWNER);
const githubRepo = normalizeOptional(process.env.NEXT_PUBLIC_GITHUB_REPO);
const githubUrl =
  githubOwner && githubRepo
    ? `https://github.com/${encodeURIComponent(githubOwner)}/${encodeURIComponent(githubRepo)}`
    : null;

export const siteConfig: SiteConfig = {
  name: "N.O.V.A",
  fullName: "Neural Orchestration and Virtual Assistant",
  tagline: "Your Desktop. Your AI. Your Control.",
  description:
    "N.O.V.A (Neural Orchestration and Virtual Assistant) is a local-first AI desktop assistant for Windows designed to understand your context, run local intelligence through Ollama, and evolve into a controlled agentic workspace.",
  siteUrl: resolveSiteUrl(),
  githubOwner,
  githubRepo,
  githubUrl,
  supportUrl: normalizeOptional(process.env.NEXT_PUBLIC_SUPPORT_URL),
  supportEmail: normalizeOptional(process.env.NEXT_PUBLIC_SUPPORT_EMAIL),
  expectedArtifacts: {
    installer: "N.O.V.A-Setup.exe",
    portable: "N.O.V.A-Portable.exe",
    unpackagedRef: "release/win-unpacked/N.O.V.A.exe",
  },
  models: {
    defaultText: "qwen3.5:4b",
    visionPreview: "qwen3-vl:8b",
  },
};
