import Image from "next/image";
import { FaGithub, FaLinkedin, FaEnvelope, FaFileAlt } from "react-icons/fa";
import CopyEmailButton from "@/components/CopyEmailButton";

export default function Hero() {
  return (
    <section
      id="home"
      className="w-full relative min-h-screen flex items-center justify-center text-white overflow-hidden"
    >
      <div className="relative max-w-6xl mx-auto px-6 py-24 z-10">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-16">
          {/* Left: Profile Image */}
          <div className="flex-shrink-0">
            <Image
              src="/logos/me.jpg"
              alt="Nathanial Hapeman"
              width={256}
              height={256}
              className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover border-4 border-emerald-400/50 shadow-lg shadow-emerald-500/30"
              preload
            />
          </div>

          {/* Right: Content */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-5xl md:text-7xl font-bold mb-3 bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Nathanial Hapeman
            </h1>

            <p className="text-xl md:text-2xl text-emerald-300 font-medium mb-6">
              Senior Software Engineer
            </p>

            <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-2xl mx-auto md:mx-0">
              I&apos;m a software engineer based in Los Angeles with 12+ years of experience
              tackling challenging problems across defense hardware, hardware test automation,
              machine learning, and geospatial visualization. I specialize in bridging the gap
              between engineering and operations, collaborating closely with factory technicians,
              physicists, and annotators to build reliable software. I&apos;m currently a Software
              Engineer at Anduril Industries, where I lead end-of-line test and burn-in software for
              Sentry tower pan-tilt units, own station imaging and NixOS releases, and work hands-on
              across Python, Rust, and embedded Linux.
            </p>

            {/* Primary CTAs & Social Links */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-emerald-700 to-teal-700 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold shadow-lg shadow-emerald-500/25 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <FaFileAlt aria-hidden="true" />
                <span>Resume</span>
              </a>

              <a
                href="#experience"
                className="inline-flex items-center px-5 py-2.5 rounded-lg border border-emerald-400/50 hover:border-cyan-300 hover:bg-emerald-900/30 text-emerald-200 hover:text-cyan-200 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                View Experience
              </a>

              <CopyEmailButton />

              <div className="flex items-center gap-5 md:ml-1">
                <a
                  href="mailto:nhapeman@gmail.com"
                  className="text-emerald-300 hover:text-cyan-300 transition-all duration-300 text-2xl hover:scale-110 transform rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                  aria-label="Email Nathanial Hapeman"
                >
                  <FaEnvelope aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/nate-h"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-300 hover:text-cyan-300 transition-all duration-300 text-2xl hover:scale-110 transform rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                  aria-label="GitHub profile"
                >
                  <FaGithub aria-hidden="true" />
                </a>
                <a
                  href="https://www.linkedin.com/in/nhapeman/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-300 hover:text-cyan-300 transition-all duration-300 text-2xl hover:scale-110 transform rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                  aria-label="LinkedIn profile"
                >
                  <FaLinkedin aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
