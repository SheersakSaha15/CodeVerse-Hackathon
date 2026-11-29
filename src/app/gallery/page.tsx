import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight, Download, Images } from "lucide-react";
import { ProductGallery } from "@/components/ProductGallery";

export const metadata: Metadata = {
  title: "Product Gallery",
  description:
    "Live screenshots of the N.O.V.A Windows desktop application in action: Assistant workspaces, theme settings, floating 3D widget, personal context profile, and system diagnostics.",
};

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-slate-800/80 pb-8 md:flex-row md:items-end">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300">
            <Images className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Live Desktop Captures</span>
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            N.O.V.A Product Gallery
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            Actual captures of the running N.O.V.A Windows desktop application — showcasing standby
            and focus conversation modes, compact &amp; floating 3D widget layouts, visual themes,
            personal context calibration, and real-time Ollama/voice/MCP diagnostics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href="/download"
            className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download for Windows</span>
          </Link>
          <Link
            href="/docs"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800"
          >
            <span>Read Docs</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="mt-10">
        <ProductGallery />
      </div>
    </div>
  );
}
