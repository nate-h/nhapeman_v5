import Image from "next/image";
import { FaGraduationCap } from "react-icons/fa";
import { experience, education } from "@/lib/experience";

export default function Experience() {
  return (
    <section id="experience" className="w-full relative py-20">
      <div className="relative max-w-6xl mx-auto px-6 z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
          Experience
        </h2>
        <p className="text-center text-slate-300 mb-12 max-w-2xl mx-auto">
          12+ years building hardware test automation, embedded Linux systems, ML pipelines, and
          real-time visualization tools.
        </p>

        <div className="space-y-8 max-w-5xl mx-auto">
          {experience.map((job) => (
            <article
              key={job.id}
              className="bg-slate-900/75 backdrop-blur-md rounded-xl p-6 sm:p-8 border border-emerald-500/25 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/20"
            >
              {/* Header with Logo */}
              <div className="flex items-center gap-4 mb-5">
                <div className="flex-shrink-0">
                  <div className="relative w-14 h-14 sm:w-20 sm:h-20 bg-slate-950/80 rounded-lg border border-emerald-500/30 flex items-center justify-center overflow-hidden p-2">
                    {job.logoUrl ? (
                      <Image
                        src={job.logoUrl}
                        alt={`${job.company} logo`}
                        fill
                        sizes="80px"
                        className="object-contain p-2"
                      />
                    ) : (
                      <span className="text-2xl sm:text-3xl font-bold text-emerald-400">
                        {job.company.charAt(0)}
                      </span>
                    )}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-cyan-300">{job.company}</h3>
                  <p className="text-emerald-300 font-medium">{job.position}</p>
                  <p className="text-slate-400 text-sm">{job.period}</p>
                </div>
              </div>

              {/* Summary & Structured Bullet Groups */}
              <div className="text-slate-300 mb-6 leading-relaxed space-y-4">
                <p>{job.summary}</p>
                <div className="space-y-4">
                  {job.groups.map((group) => (
                    <div key={group.title}>
                      <h4 className="text-slate-100 font-semibold mb-1.5">{group.title}</h4>
                      <ul className="list-disc pl-5 space-y-1 text-slate-300 marker:text-emerald-400/70">
                        {group.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-emerald-950/70 border border-emerald-500/30 text-emerald-200 text-xs rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}

          {/* Education */}
          {education.map((edu) => (
            <article
              key={edu.institution}
              className="bg-slate-900/75 backdrop-blur-md rounded-xl p-6 border border-emerald-500/25 flex items-center gap-4"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-slate-950/80 border border-emerald-500/30 flex items-center justify-center text-emerald-400 text-xl">
                <FaGraduationCap aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-cyan-300">{edu.institution}</h3>
                <p className="text-emerald-200 text-sm sm:text-base">{edu.degree}</p>
                <p className="text-slate-400 text-xs sm:text-sm">{edu.period}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
