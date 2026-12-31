"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { projects } from "@/lib/projects";
import { FaGithub, FaExternalLinkAlt, FaTimes } from "react-icons/fa";
import { Project } from "@/types";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const openProject = (project: Project) => {
    openerRef.current = document.activeElement as HTMLElement | null;
    setSelectedProject(project);
  };

  const closeProject = () => {
    setSelectedProject(null);
    openerRef.current?.focus();
  };

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
        openerRef.current?.focus();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (e.shiftKey) {
          if (active === first || !dialogRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (active === last || !dialogRef.current.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const renderCard = (project: Project) => (
    <article
      key={project.id}
      className="relative flex flex-col bg-slate-900/75 backdrop-blur-md rounded-xl border border-emerald-500/25 overflow-hidden hover:border-cyan-400/60 has-[button:focus-visible]:ring-2 has-[button:focus-visible]:ring-cyan-400 transition-all duration-300 group hover:shadow-2xl hover:shadow-emerald-500/20"
    >
      <div
        className={`relative h-48 overflow-hidden flex items-center justify-center p-3 ${project.bgColor || "bg-slate-950"}`}
      >
        {project.imageUrl ? (
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain p-3 transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600">
            <div className="text-white text-6xl opacity-30 font-bold">
              {project.title.charAt(0)}
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold mb-2 text-cyan-300 group-hover:text-emerald-300 transition-colors">
          <button
            type="button"
            onClick={() => openProject(project)}
            className="text-left after:absolute after:inset-0 focus-visible:outline-none cursor-pointer"
          >
            {project.title}
          </button>
        </h3>
        <p className="text-slate-300 mb-4 text-sm leading-relaxed line-clamp-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 bg-emerald-950/70 border border-emerald-500/30 text-emerald-200 text-xs rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between pt-3 border-t border-emerald-500/15">
          <div className="relative z-10 flex gap-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-emerald-300 hover:text-cyan-300 transition-colors text-sm rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <FaGithub aria-hidden="true" />
                <span>Code</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-emerald-300 hover:text-cyan-300 transition-colors text-sm rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <FaExternalLinkAlt aria-hidden="true" />
                <span>{project.liveLabel ?? "Live Demo"}</span>
              </a>
            )}
          </div>
          <span
            aria-hidden="true"
            className="text-xs font-medium text-slate-400 group-hover:text-cyan-300 transition-colors"
          >
            Details &rarr;
          </span>
        </div>
      </div>
    </article>
  );

  return (
    <section id="projects" className="w-full relative py-20">
      <div className="relative max-w-6xl mx-auto px-6 z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
          Featured Projects
        </h2>
        <p className="text-center text-slate-300 mb-12 max-w-2xl mx-auto">
          Selected personal projects exploring audio visualization, computer vision,
          microcontrollers, and real-time operator interfaces.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map(renderCard)}
        </div>
      </div>

      {/* Accessible Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] flex items-center justify-center p-4"
          onClick={closeProject}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="bg-gradient-to-br from-slate-900 to-emerald-950 border border-emerald-500/40 rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Non-scrolling Modal Header */}
            <div className="relative z-10 flex-shrink-0 bg-gradient-to-r from-emerald-800/90 via-teal-800/90 to-cyan-800/90 border-b border-emerald-500/30 p-6 pr-16">
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeProject}
                className="absolute top-4 right-4 rounded-full bg-slate-950/60 hover:bg-slate-950/85 text-white p-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 cursor-pointer"
                aria-label="Close project details"
              >
                <FaTimes className="text-lg" aria-hidden="true" />
              </button>

              <h3
                id="project-modal-title"
                className="text-2xl sm:text-3xl font-bold text-white mb-2.5"
              >
                {selectedProject.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-0.5 bg-slate-950/40 border border-white/20 text-white text-xs sm:text-sm rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Scrollable Modal Body */}
            <div className="min-h-0 overflow-y-auto p-6 sm:p-8">
              <div className="project-prose max-w-none">
                {selectedProject.fullDescription ? (
                  selectedProject.fullDescription
                ) : (
                  <p>{selectedProject.description}</p>
                )}
              </div>

              {/* Links */}
              {(selectedProject.githubUrl || selectedProject.liveUrl) && (
                <div className="flex flex-wrap gap-4 mt-8 pt-6 border-t border-emerald-500/20">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-700 to-teal-700 hover:from-emerald-600 hover:to-teal-600 rounded-lg font-semibold transition-all shadow-lg shadow-emerald-500/25 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                    >
                      <FaGithub aria-hidden="true" />
                      <span>View Code</span>
                    </a>
                  )}
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 bg-transparent border border-emerald-400 hover:border-cyan-300 hover:bg-emerald-900/30 rounded-lg font-semibold transition-all text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                    >
                      <FaExternalLinkAlt aria-hidden="true" />
                      <span>{selectedProject.liveLabel ?? "Live Demo"}</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
