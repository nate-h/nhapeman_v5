import Link from "next/link";
import Image from "next/image";
import { FaArrowLeft } from "react-icons/fa";

export default function NotFound() {
  return (
    <main className="relative z-10 min-h-screen flex items-center justify-center px-6 py-20">
      <div className="bg-slate-900/75 backdrop-blur-md rounded-2xl border border-emerald-500/25 p-8 sm:p-10 max-w-md w-full text-center shadow-2xl shadow-emerald-500/15">
        <div className="flex justify-center mb-5">
          <Image
            src="/logos/logo.png"
            alt="NH Logo"
            width={48}
            height={48}
            className="w-12 h-12 object-contain opacity-90"
          />
        </div>

        <p className="text-6xl sm:text-7xl font-bold bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent mb-3">
          404
        </p>

        <h1 className="text-2xl font-bold text-slate-100 mb-3">Page not found</h1>

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
          Looks like this route drifted off into deep space.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold shadow-lg shadow-emerald-500/25 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            <FaArrowLeft className="text-xs" aria-hidden="true" />
            <span>Back Home</span>
          </Link>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-5 py-2.5 rounded-lg border border-emerald-400/50 hover:border-cyan-300 hover:bg-emerald-900/30 text-emerald-200 hover:text-cyan-200 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            Resume
          </a>
        </div>
      </div>
    </main>
  );
}
