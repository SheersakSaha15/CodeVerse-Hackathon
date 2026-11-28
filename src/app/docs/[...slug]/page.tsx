import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import {
  getAllDocs,
  getDocBySlug,
  getDocsNavigation,
  getDocsSearchIndex,
} from "@/lib/docs";
import { DocsShell } from "@/components/DocsShell";
import { MdxRenderer } from "@/components/MdxRenderer";
import { StatusBadge, StatusKind } from "@/components/StatusBadge";

interface DocPageProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateStaticParams() {
  return getAllDocs().map((doc) => ({
    slug: doc.slug.split("/"),
  }));
}

export async function generateMetadata({ params }: DocPageProps): Promise<Metadata> {
  const { slug } = await params;
  const result = getDocBySlug(slug);
  if (!result) {
    return { title: "Documentation Not Found" };
  }
  return {
    title: `${result.doc.title} — Docs`,
    description: result.doc.description || `N.O.V.A documentation: ${result.doc.title}`,
  };
}

function mapBadgeStatus(status: string | undefined): { kind: StatusKind; label?: string } | null {
  if (!status) return null;
  if (status === "approved") return { kind: "approved" };
  if (status === "implemented") return { kind: "implemented" };
  if (status === "preview") return { kind: "preview" };
  if (status === "planned") return { kind: "planned" };
  if (status === "stable") return { kind: "approved", label: "Verified Guide" };
  return null;
}

export default async function DocArticlePage({ params }: DocPageProps) {
  const { slug } = await params;
  const result = getDocBySlug(slug);
  if (!result) {
    notFound();
  }

  const { doc, prev, next } = result;
  const groups = getDocsNavigation();
  const searchIndex = getDocsSearchIndex();
  const badge = mapBadgeStatus(doc.status);

  return (
    <DocsShell groups={groups} searchIndex={searchIndex}>
      <div className="flex gap-10">
        <article className="min-w-0 flex-1 max-w-3xl">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-400"
          >
            <Link href="/docs" className="hover:text-slate-200">
              Documentation
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
            <span className="text-slate-300">{doc.sectionTitle}</span>
            <ChevronRight className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
            <span className="font-medium text-sky-300">{doc.title}</span>
          </nav>

          {/* Header */}
          <header className="border-b border-slate-800/80 pb-6">
            <div className="flex flex-wrap items-center gap-2.5">
              {badge && <StatusBadge status={badge.kind} customLabel={badge.label} />}
              {doc.version && (
                <span className="rounded-full border border-slate-800 bg-slate-900 px-2.5 py-0.5 font-mono text-[11px] text-slate-400">
                  {doc.version}
                </span>
              )}
            </div>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {doc.title}
            </h1>
            {doc.description && (
              <p className="mt-2.5 text-base leading-relaxed text-slate-400">
                {doc.description}
              </p>
            )}
          </header>

          {/* MDX Content */}
          <div className="py-8">
            <MdxRenderer source={doc.content} />
          </div>

          {/* Prev / Next Navigation */}
          <nav
            aria-label="Article pagination"
            className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-8 sm:grid-cols-2"
          >
            {prev ? (
              <Link
                href={`/docs/${prev.slug}`}
                className="group flex flex-col rounded-xl border border-slate-800 bg-[#0b101b] p-4 transition-colors hover:border-slate-700"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Previous</span>
                </span>
                <span className="mt-1 font-medium text-slate-200 group-hover:text-sky-300">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {next ? (
              <Link
                href={`/docs/${next.slug}`}
                className="group flex flex-col items-end rounded-xl border border-slate-800 bg-[#0b101b] p-4 text-right transition-colors hover:border-slate-700"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                  <span>Next</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="mt-1 font-medium text-slate-200 group-hover:text-sky-300">
                  {next.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
          </nav>
        </article>

        {/* On-this-page TOC */}
        {doc.headings.length > 0 && (
          <aside className="hidden w-56 shrink-0 xl:block">
            <div className="sticky top-24">
              <h2 className="text-xs font-semibold tracking-wider text-slate-200 uppercase">
                On this page
              </h2>
              <ul className="mt-3 space-y-2 border-l border-slate-800/80 pl-3 text-xs">
                {doc.headings.map((h) => (
                  <li key={h.id} className={h.depth === 3 ? "pl-3" : ""}>
                    <a
                      href={`#${h.id}`}
                      className="block text-slate-400 transition-colors hover:text-sky-300"
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        )}
      </div>
    </DocsShell>
  );
}
