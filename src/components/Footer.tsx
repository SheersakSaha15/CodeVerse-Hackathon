import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NovaLogo } from "./NovaLogo";
import { siteConfig } from "@/lib/config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#05070c]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="space-y-4 md:col-span-1">
            <NovaLogo showSubtitle />
            <p className="text-sm leading-relaxed text-slate-400">
              Neural Orchestration and Virtual Assistant — a local-first AI desktop assistant for
              Windows built with Electron, React, TypeScript, Ollama, and local speech &amp;
              perception engines.
            </p>
            <p className="text-xs text-slate-500">
              Platform target: Windows 10/11 (64-bit)
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wider text-slate-200 uppercase">
              Product
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#features" className="text-slate-400 transition-colors hover:text-white">
                  Capabilities
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="text-slate-400 transition-colors hover:text-white">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/#roadmap" className="text-slate-400 transition-colors hover:text-white">
                  Development Roadmap
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-slate-400 transition-colors hover:text-white">
                  Product Gallery
                </Link>
              </li>
              <li>
                <Link href="/download" className="text-slate-400 transition-colors hover:text-white">
                  Download for Windows
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wider text-slate-200 uppercase">
              Documentation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/docs/getting-started/introduction-to-nova"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Getting Started
                </Link>
              </li>
              <li>
                <Link
                  href="/docs/getting-started/installing-local-models"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Ollama &amp; Model Setup
                </Link>
              </li>
              <li>
                <Link
                  href="/docs/developer-documentation/project-architecture"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Developer Architecture
                </Link>
              </li>
              <li>
                <Link
                  href="/docs/roadmap-and-releases/current-development-status"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Release Status (M1–M8)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wider text-slate-200 uppercase">
              Trust &amp; Project
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/privacy" className="text-slate-400 transition-colors hover:text-white">
                  Privacy &amp; Transparency
                </Link>
              </li>
              <li>
                <Link
                  href="/docs/privacy-and-security/known-limitations"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Known Limitations
                </Link>
              </li>
              {siteConfig.githubUrl && (
                <li>
                  <a
                    href={siteConfig.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-white"
                  >
                    <span>GitHub Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              )}
              {siteConfig.supportUrl && (
                <li>
                  <a
                    href={siteConfig.supportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-white"
                  >
                    <span>Support</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              )}
              {siteConfig.supportEmail && (
                <li>
                  <a
                    href={`mailto:${siteConfig.supportEmail}`}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {siteConfig.supportEmail}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>&copy; {year} N.O.V.A Desktop Project. All rights reserved.</p>
          <p>
            Models via Ollama (<code>qwen3.5:4b</code> / <code>qwen3-vl:8b</code> preview) are
            downloaded separately from the Windows installer.
          </p>
        </div>
      </div>
    </footer>
  );
}
