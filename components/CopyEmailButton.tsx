"use client";

import { useState, useRef, useEffect } from "react";
import { FaRegCopy, FaCheck } from "react-icons/fa";

const EMAIL = "nhapeman@gmail.com";

interface CopyEmailButtonProps {
  variant?: "button" | "inline";
}

export default function CopyEmailButton({ variant = "button" }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(EMAIL);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = EMAIL;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "absolute";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }

      setCopied(true);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Silently ignore if clipboard permissions are denied
    }
  };

  if (variant === "inline") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        title={`Copy ${EMAIL}`}
        aria-label={copied ? "Email copied to clipboard" : `Copy ${EMAIL}`}
        className={`inline-flex items-center gap-1.5 text-sm transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer ${
          copied ? "text-emerald-300" : "text-slate-400 hover:text-cyan-300"
        }`}
      >
        {copied ? (
          <FaCheck className="text-xs" aria-hidden="true" />
        ) : (
          <FaRegCopy className="text-xs" aria-hidden="true" />
        )}
        <span aria-live="polite">{copied ? "Copied!" : "Copy"}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={`Copy ${EMAIL}`}
      aria-label={copied ? "Email copied to clipboard" : `Copy ${EMAIL}`}
      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 cursor-pointer ${
        copied
          ? "border-emerald-400 bg-emerald-900/50 text-emerald-200"
          : "border-emerald-500/35 bg-slate-900/60 hover:border-cyan-300 hover:bg-emerald-900/30 text-emerald-200 hover:text-cyan-200"
      }`}
    >
      {copied ? (
        <FaCheck className="text-sm text-emerald-300" aria-hidden="true" />
      ) : (
        <FaRegCopy className="text-sm" aria-hidden="true" />
      )}
      <span aria-live="polite">{copied ? "Copied!" : "Copy Email"}</span>
    </button>
  );
}
