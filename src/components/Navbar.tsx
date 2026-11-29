"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  Download,
  Hash,
  Images,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";
import { NovaLogo } from "./NovaLogo";
import { siteConfig } from "@/lib/config";

type HomeSectionId = "top" | "features" | "how-it-works";

const HOME_SECTIONS: Array<{ id: HomeSectionId; href: string; label: string; isAnchor?: boolean }> = [
  { id: "top", href: "/", label: "Home" },
  { id: "features", href: "/#features", label: "Features", isAnchor: true },
  { id: "how-it-works", href: "/#how-it-works", label: "How It Works", isAnchor: true },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHomeSection, setActiveHomeSection] = useState<HomeSectionId>("top");

  useEffect(() => {
    if (pathname !== "/") return;

    const updateFromScroll = () => {
      const howEl = document.getElementById("how-it-works");
      const featEl = document.getElementById("features");
      const scrollY = window.scrollY;
      const offset = 140;

      if (howEl && scrollY + offset >= howEl.offsetTop) {
        setActiveHomeSection("how-it-works");
      } else if (featEl && scrollY + offset >= featEl.offsetTop) {
        setActiveHomeSection("features");
      } else {
        setActiveHomeSection("top");
      }
    };

    updateFromScroll();
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("hashchange", updateFromScroll);
    return () => {
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("hashchange", updateFromScroll);
    };
  }, [pathname]);

  const isRouteActive = (href: string) => {
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isGettingStarted = pathname.startsWith("/docs/getting-started");
  const isDocsActive = (pathname === "/docs" || pathname.startsWith("/docs/")) && !isGettingStarted;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#07090f]/85 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          aria-label="N.O.V.A Home"
        >
          <NovaLogo />
        </Link>

        {/* Desktop navigation: visually separates Home-page sections from standalone pages */}
        <div className="hidden items-center gap-2.5 md:flex">
          {/* Group 1: Single-page sections on / */}
          <div
            aria-label="Home page sections"
            className="inline-flex items-center gap-0.5 rounded-xl border border-slate-800/90 bg-slate-900/65 p-1"
          >
            {HOME_SECTIONS.map((item) => {
              const active = pathname === "/" && activeHomeSection === item.id;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 lg:px-3 lg:text-sm ${
                    active
                      ? "bg-slate-800 text-white shadow-sm"
                      : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
                  }`}
                >
                  {item.isAnchor && (
                    <Hash
                      className={`h-3 w-3 ${active ? "text-sky-400" : "text-slate-500"}`}
                      aria-hidden="true"
                    />
                  )}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          <span className="h-5 w-px bg-slate-800" aria-hidden="true" />

          {/* Group 2: Dedicated multi-page routes */}
          <div aria-label="Separate application pages" className="inline-flex items-center gap-2">
            <Link
              href="/docs/getting-started/introduction-to-nova"
              className={`hidden items-center gap-1.5 rounded-xl border px-3 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 lg:inline-flex ${
                isGettingStarted
                  ? "border-sky-500/50 bg-sky-500/15 text-sky-200"
                  : "border-slate-800 bg-slate-900/50 text-slate-200 hover:border-slate-700 hover:bg-slate-800/80 hover:text-white"
              }`}
            >
              <Compass className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              <span>Getting Started</span>
            </Link>

            <Link
              href="/gallery"
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                isRouteActive("/gallery")
                  ? "border-sky-500/50 bg-sky-500/15 text-sky-200"
                  : "border-slate-800 bg-slate-900/50 text-slate-200 hover:border-slate-700 hover:bg-slate-800/80 hover:text-white"
              }`}
            >
              <Images className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              <span>Gallery</span>
            </Link>

            <Link
              href="/docs"
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                isDocsActive
                  ? "border-sky-500/50 bg-sky-500/15 text-sky-200"
                  : "border-slate-800 bg-slate-900/50 text-slate-200 hover:border-slate-700 hover:bg-slate-800/80 hover:text-white"
              }`}
            >
              <BookOpen className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              <span>Documentation</span>
            </Link>

            <Link
              href="/download"
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
                isRouteActive("/download")
                  ? "bg-sky-400 text-slate-950 ring-2 ring-sky-300/60"
                  : "bg-sky-500 text-slate-950 hover:bg-sky-400"
              }`}
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download</span>
            </Link>
          </div>
        </div>

        {/* Right utility routes */}
        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/privacy"
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
              isRouteActive("/privacy")
                ? "bg-slate-800/80 text-white"
                : "text-slate-400 hover:bg-slate-800/40 hover:text-slate-200"
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span>Privacy</span>
          </Link>

          {siteConfig.githubUrl && (
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-400 transition-colors hover:bg-slate-800/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-slate-800/80 bg-[#07090f] px-4 py-4 md:hidden"
        >
          <div className="space-y-4">
            <div>
              <div className="px-3 pb-1.5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                Overview (Home Page Sections)
              </div>
              <div className="flex flex-col gap-1 rounded-xl border border-slate-800/80 bg-slate-900/40 p-1.5">
                {HOME_SECTIONS.map((item) => {
                  const active = pathname === "/" && activeHomeSection === item.id;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                        active
                          ? "bg-slate-800 text-white"
                          : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
                      }`}
                    >
                      {item.isAnchor && (
                        <Hash className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                      )}
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="px-3 pb-1.5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                Pages
              </div>
              <div className="flex flex-col gap-1.5">
                <Link
                  href="/docs/getting-started/introduction-to-nova"
                  onClick={() => setMobileOpen(false)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors ${
                    isGettingStarted
                      ? "border-sky-500/50 bg-sky-500/15 text-sky-200"
                      : "border-slate-800 bg-slate-900/50 text-slate-200 hover:bg-slate-800"
                  }`}
                >
                  <Compass className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>Getting Started</span>
                </Link>

                <Link
                  href="/gallery"
                  onClick={() => setMobileOpen(false)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors ${
                    isRouteActive("/gallery")
                      ? "border-sky-500/50 bg-sky-500/15 text-sky-200"
                      : "border-slate-800 bg-slate-900/50 text-slate-200 hover:bg-slate-800"
                  }`}
                >
                  <Images className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>Product Gallery</span>
                </Link>

                <Link
                  href="/docs"
                  onClick={() => setMobileOpen(false)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors ${
                    isDocsActive
                      ? "border-sky-500/50 bg-sky-500/15 text-sky-200"
                      : "border-slate-800 bg-slate-900/50 text-slate-200 hover:bg-slate-800"
                  }`}
                >
                  <BookOpen className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>Documentation</span>
                </Link>

                <Link
                  href="/privacy"
                  onClick={() => setMobileOpen(false)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors ${
                    isRouteActive("/privacy")
                      ? "border-sky-500/50 bg-sky-500/15 text-sky-200"
                      : "border-slate-800 bg-slate-900/50 text-slate-200 hover:bg-slate-800"
                  }`}
                >
                  <ShieldCheck className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  <span>Privacy &amp; Transparency</span>
                </Link>

                {siteConfig.githubUrl && (
                  <a
                    href={siteConfig.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/50 px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800"
                  >
                    <span>GitHub Repository</span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" />
                  </a>
                )}

                <Link
                  href="/download"
                  onClick={() => setMobileOpen(false)}
                  className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download for Windows</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
