"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import type { DocNavGroup, DocSearchItem } from "@/lib/docs";
import { DocsSearch } from "./DocsSearch";

interface DocsSidebarProps {
  groups: DocNavGroup[];
  searchIndex: DocSearchItem[];
  onNavigate?: () => void;
}

function SidebarContent({ groups, searchIndex, onNavigate }: DocsSidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const toggleGroup = (id: string) => {
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      <DocsSearch items={searchIndex} />

      <div className="rounded-xl border border-slate-800/90 bg-slate-900/50 px-3 py-2 text-[11px] text-slate-400">
        <span className="font-medium text-slate-200">Target:</span> Windows Desktop (M0–M3.5)
      </div>

      <nav aria-label="Documentation sections" className="space-y-5">
        {groups.map((group) => {
          const isCollapsed = Boolean(collapsed[group.section.id]);
          return (
            <div key={group.section.id}>
              <button
                type="button"
                onClick={() => toggleGroup(group.section.id)}
                className="flex w-full items-center justify-between py-1 text-left text-xs font-semibold tracking-wider text-slate-200 uppercase hover:text-white"
              >
                <span>{group.section.title}</span>
                {isCollapsed ? (
                  <ChevronRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                )}
              </button>

              {!isCollapsed && (
                <ul className="mt-1.5 space-y-0.5 border-l border-slate-800/90 pl-2.5">
                  {group.items.map((item) => {
                    const href = `/docs/${item.slug}`;
                    const active = pathname === href;
                    return (
                      <li key={item.slug}>
                        <Link
                          href={href}
                          onClick={onNavigate}
                          className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[13px] transition-colors ${
                            active
                              ? "bg-sky-500/15 font-medium text-sky-300"
                              : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
                          }`}
                        >
                          <span className="truncate">{item.title}</span>
                          {item.status === "preview" && (
                            <span className="shrink-0 rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-medium text-amber-300">
                              Preview
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );
}

export function DocsShell({
  groups,
  searchIndex,
  children,
}: {
  groups: DocNavGroup[];
  searchIndex: DocSearchItem[];
  children: React.ReactNode;
}) {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Mobile Docs Toolbar */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-800/80 py-3 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileDrawerOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200"
        >
          <Menu className="h-4 w-4 text-sky-400" aria-hidden="true" />
          <span>Docs Navigation</span>
        </button>
        <div className="w-48 sm:w-64">
          <DocsSearch items={searchIndex} />
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <div className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col overflow-y-auto border-r border-slate-800 bg-[#07090f] p-5">
            <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-sm font-semibold text-white">N.O.V.A Documentation</span>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Close documentation menu"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <SidebarContent
              groups={groups}
              searchIndex={searchIndex}
              onNavigate={() => setMobileDrawerOpen(false)}
            />
          </div>
        </div>
      )}

      <div className="flex gap-10 py-8 lg:py-12">
        <aside className="hidden w-72 shrink-0 lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2">
            <SidebarContent groups={groups} searchIndex={searchIndex} />
          </div>
        </aside>

        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
