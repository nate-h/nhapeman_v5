import { FaGithub, FaLinkedin, FaEnvelope, FaFileAlt, FaArrowUp } from "react-icons/fa";
import CopyEmailButton from "@/components/CopyEmailButton";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full relative border-t border-emerald-500/20 bg-slate-950/60 backdrop-blur-sm py-10">
      <div className="relative max-w-6xl mx-auto px-6 z-10">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-sm text-slate-400">
            &copy; {currentYear} <span className="text-emerald-300">Nathanial Hapeman</span>. All
            rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 text-sm">
            <span className="inline-flex items-center gap-2">
              <a
                href="mailto:nhapeman@gmail.com"
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-cyan-300 transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <FaEnvelope aria-hidden="true" />
                <span>Email</span>
              </a>
              <span className="text-slate-600" aria-hidden="true">
                /
              </span>
              <CopyEmailButton variant="inline" />
            </span>
            <a
              href="https://github.com/nate-h"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-cyan-300 transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <FaGithub aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/nhapeman/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-cyan-300 transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <FaLinkedin aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-emerald-300 hover:text-cyan-300 transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <FaFileAlt aria-hidden="true" />
              <span>Resume</span>
            </a>
            <a
              href="#home"
              className="inline-flex items-center gap-1 text-slate-400 hover:text-cyan-300 transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              aria-label="Back to top"
            >
              <FaArrowUp className="text-xs" aria-hidden="true" />
              <span>Top</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
