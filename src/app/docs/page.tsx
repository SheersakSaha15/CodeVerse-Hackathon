import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { getDocsNavigation, getDocsSearchIndex } from "@/lib/docs";
import { DocsShell } from "@/components/DocsShell";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Official N.O.V.A documentation covering installation, Ollama and local model setup, user guides, privacy and security, troubleshooting, developer architecture, and roadmap.",
};

export default function DocsIndexPage() {
  const groups = getDocsNavigation();
  const searchIndex = getDocsSearchIndex();

  return (
    <DocsShell groups={groups} searchIndex={searchIndex}>
      <div className="max-w-4xl space-y-10">
        <div className="border-b border-slate-800/80 pb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>N.O.V.A Technical Documentation</span>
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Documentation Hub
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            Complete guides for installing N.O.V.A on Windows, configuring Ollama and local models (
            <code>qwen3.5:4b</code> and <code>qwen3-vl:8b</code> preview), understanding privacy
            boundaries, troubleshooting errors, and contributing to the desktop codebase.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {groups.map((group) => {
            const firstDoc = group.items[0];
            return (
              <section
                key={group.section.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0b101b] p-6"
              >
                <div>
                  <h2 className="text-lg font-semibold text-white">{group.section.title}</h2>
                  <p className="mt-1.5 text-sm text-slate-400">{group.section.description}</p>
                  <ul className="mt-4 space-y-1.5 text-sm">
                    {group.items.slice(0, 5).map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`/docs/${item.slug}`}
                          className="text-slate-300 transition-colors hover:text-sky-400"
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {firstDoc && (
                  <div className="mt-5 border-t border-slate-800/80 pt-3">
                    <Link
                      href={`/docs/${firstDoc.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300"
                    >
                      <span>
                        Browse all {group.items.length} articles in {group.section.title}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </DocsShell>
  );
}
