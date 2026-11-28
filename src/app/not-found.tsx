import React from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-28 text-center">
      <span className="rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1 font-mono text-xs text-sky-400">
        404 — Page Not Found
      </span>
      <h1 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        This page doesn&apos;t exist
      </h1>
      <p className="mt-3 text-base text-slate-400">
        The requested route or documentation page could not be found. It may have moved or is not
        published yet.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/docs"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800"
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          <span>Browse Documentation</span>
        </Link>
      </div>
    </section>
  );
}
