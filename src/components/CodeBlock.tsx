"use client";

import React, { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

interface CodeBlockProps {
  children?: React.ReactNode;
  className?: string;
  title?: string;
  rawCode?: string;
}

function extractText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractText).join("");
  }
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return extractText(node.props.children);
  }
  return "";
}

export function CodeBlock({ children, className = "", title, rawCode }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const codeElement = React.isValidElement<{ className?: string; children?: React.ReactNode }>(
    children
  )
    ? children
    : null;

  const langClass = codeElement?.props?.className ?? className;
  const language = langClass.replace(/^language-/, "").trim() || "text";
  const textToCopy = (rawCode ?? extractText(codeElement?.props?.children ?? children)).replace(
    /\n$/,
    ""
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="group my-5 overflow-hidden rounded-xl border border-slate-800 bg-[#0b0f18]">
      <div className="flex items-center justify-between border-b border-slate-800/90 bg-slate-900/70 px-4 py-2 text-xs text-slate-400">
        <span className="inline-flex items-center gap-2 font-mono">
          <Terminal className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
          <span>{title ?? language}</span>
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code to clipboard"
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/70 bg-slate-800/70 px-2.5 py-1 text-xs font-medium text-slate-300 transition-colors hover:border-slate-600 hover:bg-slate-700 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span className="text-emerald-300">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="m-0! overflow-x-auto p-4 font-mono text-[0.875rem] leading-relaxed text-slate-200">
        <code>{codeElement ? codeElement.props.children : children}</code>
      </pre>
    </div>
  );
}
