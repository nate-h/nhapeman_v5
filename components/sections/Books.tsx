"use client";

import Image from "next/image";
import { books } from "@/lib/books";
import { useRef, useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function Books() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 4);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 4);
    }
  };

  useEffect(() => {
    checkScroll();
    const container = scrollContainerRef.current;

    if (container) {
      container.addEventListener("scroll", checkScroll, { passive: true });
    }

    window.addEventListener("resize", checkScroll, { passive: true });

    return () => {
      if (container) {
        container.removeEventListener("scroll", checkScroll);
      }
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  const scroll = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollAmount = Math.max(184, Math.round(container.clientWidth * 0.8));
    const newScrollLeft =
      direction === "left"
        ? container.scrollLeft - scrollAmount
        : container.scrollLeft + scrollAmount;

    const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    container.scrollTo({
      left: newScrollLeft,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section id="books" className="w-full relative py-20">
      <div className="relative max-w-6xl mx-auto px-6 z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
          Influential Career Reads
        </h2>
        <p className="text-center text-slate-300 mb-12 max-w-2xl mx-auto">
          Beyond writing code, engineering relies on communication, persuasion, initiative,
          leadership, and aligning incentives without falling into bureaucracy. Books like Turn the
          Ship Around! and No Rules Rules shaped how I work with teams, while Skunk Works, Chip War,
          and Apple in China reinforced my interest in hardware resilience and high-stakes
          engineering.
        </p>

        {/* Horizontal Scrolling Container */}
        <div className="bg-slate-900/75 backdrop-blur-md rounded-xl p-6 sm:p-8 border border-emerald-500/25 hover:border-teal-400/50 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/20">
          {/* Carousel Header Controls (never overlaps covers) */}
          <div className="flex items-center justify-between mb-5">
            <span className="text-sm text-slate-400 font-medium">{books.length} books</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scroll("left")}
                disabled={!canScrollLeft}
                className="p-2.5 rounded-full bg-slate-950/70 border border-emerald-500/30 text-emerald-300 hover:border-cyan-400 hover:text-cyan-300 disabled:opacity-35 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer"
                aria-label="Scroll books left"
              >
                <FaChevronLeft className="text-sm" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                disabled={!canScrollRight}
                className="p-2.5 rounded-full bg-slate-950/70 border border-emerald-500/30 text-emerald-300 hover:border-cyan-400 hover:text-cyan-300 disabled:opacity-35 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer"
                aria-label="Scroll books right"
              >
                <FaChevronRight className="text-sm" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="relative">
            {/* Conditional Gradient Fades */}
            <div
              aria-hidden="true"
              className={`absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-slate-900/95 to-transparent z-10 pointer-events-none transition-opacity duration-200 ${
                canScrollLeft ? "opacity-100" : "opacity-0"
              }`}
            />
            <div
              aria-hidden="true"
              className={`absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-slate-900/95 to-transparent z-10 pointer-events-none transition-opacity duration-200 ${
                canScrollRight ? "opacity-100" : "opacity-0"
              }`}
            />

            {/* Scrollable Books */}
            <div
              ref={scrollContainerRef}
              className="overflow-x-auto pt-1 px-1 pb-2 scrollbar-hide snap-x snap-mandatory"
            >
              <div className="flex gap-6">
                {books.map((book) => {
                  const searchQuery = encodeURIComponent(`${book.title} ${book.author}`);
                  const googleBooksUrl = `https://www.google.com/search?tbo=p&tbm=bks&q=${searchQuery}`;

                  return (
                    <a
                      key={book.title}
                      href={googleBooksUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 w-40 snap-start group cursor-pointer block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      {/* Book Cover */}
                      <div className="relative aspect-[2/3] mb-3 rounded-lg overflow-hidden bg-slate-950 border border-emerald-500/20 group-hover:border-cyan-400/60 transition-all duration-300 shadow-lg group-hover:shadow-emerald-500/25">
                        {book.coverUrl ? (
                          <Image
                            src={book.coverUrl}
                            alt=""
                            fill
                            sizes="160px"
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center p-4 text-center">
                            <p className="text-emerald-300 text-sm font-semibold leading-tight">
                              {book.title}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Book Info */}
                      <div className="text-center">
                        <h3 className="text-sm font-semibold text-cyan-300 mb-1 line-clamp-2 group-hover:text-emerald-300 transition-colors">
                          {book.title}
                        </h3>
                        <p className="text-xs text-slate-400 line-clamp-1">{book.author}</p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
