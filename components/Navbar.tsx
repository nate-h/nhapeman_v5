"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { FaBars, FaTimes, FaExternalLinkAlt } from "react-icons/fa";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#books", label: "Books" },
    { href: "/resume.pdf", label: "Resume", external: true },
  ];

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    external?: boolean
  ) => {
    if (external) {
      setIsOpen(false);
      return;
    }
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      element.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      setIsOpen(false);
    }
  };

  const solidBg = scrolled || isOpen;

  return (
    <header>
      <nav
        aria-label="Primary"
        className={`fixed w-full top-0 z-50 border-b shadow-lg transition-[background-color,border-color,box-shadow] duration-300 ${
          solidBg
            ? "bg-slate-950/95 backdrop-blur-md shadow-emerald-500/15 border-emerald-500/15"
            : "bg-slate-950/0 shadow-emerald-500/0 border-emerald-500/0"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => handleClick(e, "#home")}
              aria-label="Nathanial Hapeman - Back to top"
              className="flex items-center gap-2 hover:opacity-80 transition-opacity rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Image
                src="/logos/logo.png"
                alt="NH Logo"
                width={40}
                height={40}
                className="w-10 h-10 object-contain"
              />
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) =>
                link.external ? (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleClick(e, link.href, link.external)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-emerald-400/50 bg-emerald-900/30 hover:bg-emerald-800/40 hover:border-cyan-300 text-emerald-200 hover:text-cyan-200 transition-colors text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    {link.label}
                    <FaExternalLinkAlt className="text-xs" aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleClick(e, link.href, link.external)}
                    className="text-emerald-200 hover:text-cyan-300 transition-colors font-medium relative group py-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-emerald-400 group-hover:w-full transition-all duration-300"></span>
                  </a>
                )
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              ref={menuButtonRef}
              type="button"
              className="md:hidden p-2 -mr-2 text-emerald-300 hover:text-cyan-300 text-2xl transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
              aria-controls="mobile-nav-menu"
            >
              {isOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div
            id="mobile-nav-menu"
            className="md:hidden bg-slate-950/95 backdrop-blur-md border-t border-emerald-500/20 px-6 pb-4 pt-2"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleClick(e, link.href, link.external)}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="flex items-center justify-between py-3 text-emerald-200 hover:text-cyan-300 transition-colors font-medium border-b border-emerald-500/10 last:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
              >
                <span>{link.label}</span>
                {link.external && <FaExternalLinkAlt className="text-xs" aria-hidden="true" />}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
