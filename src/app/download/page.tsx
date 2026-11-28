import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { getReleasesPayload } from "@/lib/releases";
import { DownloadCenter } from "@/components/DownloadCenter";

export const metadata: Metadata = {
  title: "Download N.O.V.A for Windows",
  description:
    "Download verified Windows builds of N.O.V.A (N.O.V.A-Setup.exe and N.O.V.A-Portable.exe), inspect release metadata and SHA-256 checksums, and set up local Ollama models.",
};

export const revalidate = 300;

export default async function DownloadPage() {
  const payload = await getReleasesPayload();

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
          Windows Distribution
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Download N.O.V.A for Windows
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-400">
          Official Windows builds are packaged with electron-builder as{" "}
          <code>N.O.V.A-Setup.exe</code> and <code>N.O.V.A-Portable.exe</code> and published through
          configurable release hosting. Need setup help? See the{" "}
          <Link
            href="/docs/getting-started/installation"
            className="text-sky-400 underline decoration-sky-400/40 underline-offset-4 hover:text-sky-300"
          >
            Installation Documentation
          </Link>
          .
        </p>
      </div>

      <div className="mt-10">
        <DownloadCenter payload={payload} />
      </div>
    </div>
  );
}
