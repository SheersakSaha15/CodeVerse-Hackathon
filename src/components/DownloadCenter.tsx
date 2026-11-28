"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  FileCheck2,
  HardDrive,
  Info,
  Package,
  Terminal,
} from "lucide-react";
import type { ReleaseAssetInfo, ReleaseEntry, ReleasesPayload } from "@/lib/releases";
import { siteConfig } from "@/lib/config";
import { StatusBadge } from "./StatusBadge";

function formatBytesClient(bytes: number | null): string {
  if (bytes === null || !Number.isFinite(bytes) || bytes <= 0) {
    return "Pending release metadata";
  }
  const units = ["B", "KB", "MB", "GB"];
  let value = bytes;
  let unitIdx = 0;
  while (value >= 1024 && unitIdx < units.length - 1) {
    value /= 1024;
    unitIdx += 1;
  }
  return `${value.toFixed(unitIdx === 0 ? 0 : 1)} ${units[unitIdx]}`;
}

function formatDateClient(iso: string | null): string {
  if (!iso) return "Not yet published";
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return "Not yet published";
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function CopyHashButton({ hash }: { hash: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(hash);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1 rounded border border-slate-700 bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-slate-300 hover:bg-slate-700 hover:text-white"
    >
      {copied ? (
        <>
          <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
          <span className="text-emerald-300">Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3 w-3" aria-hidden="true" />
          <span>Copy SHA-256</span>
        </>
      )}
    </button>
  );
}

function AssetCard({
  title,
  subtitle,
  expectedFilename,
  asset,
  primary,
}: {
  title: string;
  subtitle: string;
  expectedFilename: string;
  asset: ReleaseAssetInfo | null;
  primary?: boolean;
}) {
  return (
    <div
      className={`flex flex-col justify-between rounded-2xl border p-6 ${
        primary
          ? "border-sky-500/35 bg-gradient-to-b from-sky-500/[0.07] to-[#0b101b]"
          : "border-slate-800 bg-[#0b101b]"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-white">{title}</h3>
            <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
          </div>
          <span className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-300">
            {asset?.name ?? expectedFilename}
          </span>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-slate-800/80 bg-[#080c14] p-3.5 text-xs">
          <div>
            <dt className="text-slate-500">Target OS</dt>
            <dd className="mt-0.5 font-medium text-slate-200">Windows (64-bit)</dd>
          </div>
          <div>
            <dt className="text-slate-500">File Size</dt>
            <dd className="mt-0.5 font-medium text-slate-200">
              {asset ? formatBytesClient(asset.sizeBytes) : "Unavailable"}
            </dd>
          </div>
          <div className="col-span-2">
            <dt className="flex items-center justify-between text-slate-500">
              <span>SHA-256 Checksum</span>
              {asset?.sha256 && <CopyHashButton hash={asset.sha256} />}
            </dt>
            <dd className="mt-1 break-all font-mono text-[11px] text-slate-300">
              {asset?.sha256 ?? "Not published in release metadata"}
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-6">
        {asset ? (
          <a
            href={asset.downloadUrl}
            rel="noopener noreferrer"
            className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
              primary
                ? "bg-sky-500 text-slate-950 hover:bg-sky-400"
                : "border border-slate-700 bg-slate-900 text-white hover:bg-slate-800"
            }`}
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download {asset.name}</span>
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3 text-sm font-semibold text-slate-500"
          >
            <Clock className="h-4 w-4" aria-hidden="true" />
            <span>Download coming soon — asset not yet published</span>
          </button>
        )}
      </div>
    </div>
  );
}

export function DownloadCenter({ payload }: { payload: ReleasesPayload }) {
  const hasStable = Boolean(payload.latestStable);
  const hasPrerelease = Boolean(payload.latestPrerelease);

  const [selectedChannel, setSelectedChannel] = useState<"stable" | "prerelease">(
    hasStable ? "stable" : "prerelease"
  );

  const activeRelease: ReleaseEntry | null =
    selectedChannel === "stable"
      ? payload.latestStable
      : payload.latestPrerelease;

  return (
    <div className="space-y-12">
      {/* Status Banner */}
      <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-6">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              {payload.state === "published" && <StatusBadge status="published" />}
              {payload.state === "prerelease" && (
                <StatusBadge status="preview" customLabel="Preview / Beta Build" />
              )}
              {(payload.state === "unconfigured" || payload.state === "no-releases") && (
                <StatusBadge status="coming-soon" customLabel="Upcoming Release" />
              )}
              {payload.state === "error" && (
                <StatusBadge status="preview" customLabel="Release Feed Unavailable" />
              )}

              <span className="text-xs text-slate-400">
                Supported OS: <strong className="text-slate-200">Windows (x64)</strong>
              </span>
            </div>

            <h2 className="text-xl font-semibold text-white">
              {activeRelease
                ? `${activeRelease.title} (${activeRelease.tagName})`
                : payload.state === "unconfigured"
                ? "Public release hosting is not yet connected"
                : payload.state === "no-releases"
                ? "No public Windows builds have been published yet"
                : "Release metadata could not be retrieved"}
            </h2>

            <p className="text-sm text-slate-400">
              {activeRelease ? (
                <>
                  Published{" "}
                  <strong className="text-slate-200">
                    {formatDateClient(activeRelease.publishedAt)}
                  </strong>{" "}
                  via{" "}
                  {payload.source === "github" ? "GitHub Releases" : "configured release manifest"}.
                </>
              ) : (
                "N.O.V.A binaries (NOVA-Setup.exe and NOVA-Portable.exe) are built via electron-builder and distributed through external release hosting—not bundled inside the website repository."
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {hasStable && hasPrerelease && (
              <div
                role="group"
                aria-label="Release channel selector"
                className="inline-flex rounded-xl border border-slate-800 bg-slate-900 p-1"
              >
                <button
                  type="button"
                  onClick={() => setSelectedChannel("stable")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    selectedChannel === "stable"
                      ? "bg-sky-500 text-slate-950"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  Latest Published
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedChannel("prerelease")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    selectedChannel === "prerelease"
                      ? "bg-amber-400 text-slate-950"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  Preview / Beta
                </button>
              </div>
            )}

            {activeRelease?.htmlUrl && (
              <a
                href={activeRelease.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800"
              >
                <span>View Release Page</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Unconfigured / Error detail callouts */}
        {payload.state === "unconfigured" && (
          <div className="mt-5 rounded-xl border border-slate-800 bg-[#080c14] p-4 text-xs leading-relaxed text-slate-300">
            <div className="flex items-start gap-2.5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
              <div>
              <p className="font-medium text-white">
                Download coming soon — scheduled for M4 release validation
              </p>
              <p className="mt-1 text-slate-400">
                The M0–M3.5 orchestration backend is complete, while the M3.6 N.O.V.A frontend &amp;
                onboarding and M4 Windows installer validation precede public binary distribution.
                Once a release is published, configure{" "}
                <code className="text-sky-300">NEXT_PUBLIC_GITHUB_OWNER</code> and{" "}
                <code className="text-sky-300">NEXT_PUBLIC_GITHUB_REPO</code> (or{" "}
                <code className="text-sky-300">RELEASE_MANIFEST_URL</code>) in your deployment
                environment with a release containing{" "}
                <code>{siteConfig.expectedArtifacts.installer}</code> and{" "}
                <code>{siteConfig.expectedArtifacts.portable}</code>.
              </p>
              </div>
            </div>
          </div>
        )}

        {payload.state === "no-releases" && (
          <div className="mt-5 rounded-xl border border-slate-800 bg-[#080c14] p-4 text-xs leading-relaxed text-slate-300">
            <div className="flex items-start gap-2.5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
              <div>
                <p className="font-medium text-white">
                  Connected to GitHub Releases — awaiting first published build
                </p>
                <p className="mt-1 text-slate-400">
                  Release hosting is wired to{" "}
                  {payload.repositoryUrl ? (
                    <a
                      href={`${payload.repositoryUrl}/releases`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky-300 underline decoration-sky-400/40 underline-offset-4 hover:text-sky-200"
                    >
                      {payload.repositoryUrl}/releases
                    </a>
                  ) : (
                    "the configured repository"
                  )}
                  , which currently has no published releases. Publish a release containing{" "}
                  <code>{siteConfig.expectedArtifacts.installer}</code>,{" "}
                  <code>{siteConfig.expectedArtifacts.portable}</code>, and{" "}
                  <code>NOVA-checksums.sha256</code> to activate direct downloads automatically.
                </p>
              </div>
            </div>
          </div>
        )}

        {payload.state === "error" && payload.errorMessage && (
          <div className="mt-5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs leading-relaxed text-rose-200">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
              <div>
                <p className="font-medium text-white">Unable to fetch live release metadata</p>
                <p className="mt-1 text-rose-200/80">{payload.errorMessage}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Installer & Portable Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <AssetCard
          title="Windows Installer"
          subtitle="Standard setup wizard generated via electron-builder with Start Menu and uninstall support."
          expectedFilename={siteConfig.expectedArtifacts.installer}
          asset={activeRelease?.installerAsset ?? null}
          primary
        />
        <AssetCard
          title="Windows Portable"
          subtitle="Self-contained executable generated via electron-builder for running without system installation."
          expectedFilename={siteConfig.expectedArtifacts.portable}
          asset={activeRelease?.portableAsset ?? null}
        />
      </div>

      {/* Release Notes & Checksum Asset */}
      {activeRelease && (
        <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
            <div className="flex items-center gap-2.5">
              <FileCheck2 className="h-5 w-5 text-sky-400" aria-hidden="true" />
              <h2 className="text-lg font-semibold text-white">
                Release Notes — {activeRelease.tagName}
              </h2>
            </div>
            {activeRelease.checksumAsset && (
              <a
                href={activeRelease.checksumAsset.downloadUrl}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800"
              >
                <Download className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                <span>{activeRelease.checksumAsset.name}</span>
              </a>
            )}
          </div>
          {activeRelease.notes ? (
            <pre className="mt-4 whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-300">
              {activeRelease.notes}
            </pre>
          ) : (
            <p className="mt-4 text-sm text-slate-400">
              No release notes text was provided with this release tag.
            </p>
          )}
        </div>
      )}

      {/* Important: Ollama Models Not Bundled */}
      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/[0.06] p-6">
        <div className="flex items-start gap-3">
          <Package className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
          <div className="space-y-2 text-sm leading-relaxed text-slate-300">
            <h2 className="text-base font-semibold text-white">
              Local AI models are installed separately via Ollama
            </h2>
            <p>
              Neither <code>NOVA-Setup.exe</code> nor <code>NOVA-Portable.exe</code> bundles AI
              model weights. After installing N.O.V.A, install Ollama on Windows and pull the
              configured models:
            </p>
            <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-800 bg-[#080c14] p-3 font-mono text-xs">
                <div className="text-slate-400"># Default text model</div>
                <div className="mt-1 text-sky-300">ollama pull qwen3.5:4b</div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-[#080c14] p-3 font-mono text-xs">
                <div className="text-amber-300/90"># Vision model (CPU-heavy without dGPU)</div>
                <div className="mt-1 text-amber-200">ollama pull qwen3-vl:8b</div>
              </div>
            </div>
            <p className="pt-1">
              <Link
                href="/docs/getting-started/installing-local-models"
                className="font-medium text-sky-400 underline decoration-sky-400/40 underline-offset-4 hover:text-sky-300"
              >
                Follow the step-by-step Ollama &amp; Model Setup Guide &rarr;
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Installation Instructions & System Requirements */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-6">
          <div className="flex items-center gap-2.5">
            <Terminal className="h-5 w-5 text-sky-400" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-white">Installation Instructions</h2>
          </div>
          <ol className="mt-4 space-y-3 text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-800 font-mono text-xs text-sky-400">
                1
              </span>
              <span>
                Download <strong className="text-white">NOVA-Setup.exe</strong> (for standard
                installation) or <strong className="text-white">NOVA-Portable.exe</strong> once a
                verified release is published.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-800 font-mono text-xs text-sky-400">
                2
              </span>
              <span>
                Verify the file&apos;s SHA-256 checksum in PowerShell with{" "}
                <code>Get-FileHash .\NOVA-Setup.exe -Algorithm SHA256</code> when published.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-800 font-mono text-xs text-sky-400">
                3
              </span>
              <span>
                Install Ollama for Windows, pull <code>qwen3.5:4b</code> (and optionally{" "}
                <code>qwen3-vl:8b</code>), and ensure orchestration is enabled in application
                settings. Guided first-launch registration and Ollama onboarding are arriving in
                M3.6.
              </span>
            </li>
          </ol>
          <p className="mt-4 text-xs text-slate-500">
            Developer note: local electron-builder output produces{" "}
            <code>{siteConfig.expectedArtifacts.unpackagedRef}</code> alongside the distributable
            executables.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-6">
          <div className="flex items-center gap-2.5">
            <HardDrive className="h-5 w-5 text-sky-400" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-white">System Requirements</h2>
          </div>
          <div className="mt-4 space-y-4 text-sm">
            <div>
              <div className="flex items-center gap-2 font-medium text-emerald-300">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Verified Platform Requirements</span>
              </div>
              <ul className="mt-2 space-y-1.5 text-slate-300">
                <li>• Operating System: Windows 10 or Windows 11 (64-bit)</li>
                <li>
                  • Local Inference Runtime: Ollama installed and reachable locally on Windows
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#080c14] p-4">
              <div className="font-medium text-amber-300">
                Hardware Benchmarking Pending
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Exact minimum RAM, VRAM, and disk benchmarks have not yet been published by the
                desktop team. Loading local models such as <code>qwen3.5:4b</code> and especially{" "}
                <code>qwen3-vl:8b</code> consumes substantial system RAM or GPU VRAM; integrated
                GPUs generally deliver slower inference speeds than dedicated GPUs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
