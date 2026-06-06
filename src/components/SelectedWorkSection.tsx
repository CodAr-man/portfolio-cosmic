import { motion } from "framer-motion";

import { projects } from "../content";
import { cn } from "../lib/cn";
import { SectionHeader } from "./SectionHeader";

type SelectedWorkSectionProps = {
  onViewAll: () => void;
};

export function SelectedWorkSection({ onViewAll }: SelectedWorkSectionProps) {
  return (
    <section id="selected-work" className="scroll-mt-28 bg-bg py-12 md:py-16">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Selected Work"
          title="Featured"
          accent="projects"
          description="A selection of projects I&apos;ve worked on, from concept to launch."
          action={
            <button
              type="button"
              onClick={onViewAll}
              className="group relative hidden overflow-hidden rounded-full md:inline-flex"
            >
              <span className="absolute inset-[-2px] rounded-full accent-gradient opacity-0 transition duration-300 group-hover:opacity-100" />
              <span className="relative inline-flex items-center gap-2 rounded-full border border-stroke bg-bg px-5 py-3 text-sm text-text-primary">
                View all work <span aria-hidden="true">↗</span>
              </span>
            </button>
          }
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {projects.map((project) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              viewport={{ once: true, margin: "-120px" }}
              className={cn(
                "group relative overflow-hidden rounded-[32px] border border-stroke bg-surface",
                project.span,
                project.aspect,
              )}
            >
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="dot-grid absolute inset-0 opacity-20 mix-blend-multiply" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/0 to-black/65" />

              <div className="relative z-10 flex h-full flex-col justify-between p-6 md:p-8">
                <p className="text-xs uppercase tracking-[0.3em] text-white/65">
                  {project.eyebrow}
                </p>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-2xl text-white md:text-3xl">{project.title}</h3>
                    <p className="mt-2 max-w-sm text-sm leading-7 text-white/72">
                      {project.description}
                    </p>
                  </div>

                  <div className="relative inline-flex overflow-hidden rounded-full">
                    <span className="absolute inset-[-2px] rounded-full accent-gradient opacity-0 transition duration-300 group-hover:opacity-100" />
                    <span className="relative inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-bg">
                      View <span className="font-display italic">- {project.title}</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="absolute inset-0 z-20 bg-bg/70 opacity-0 backdrop-blur-lg transition duration-500 group-hover:opacity-100" />
              <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center opacity-0 transition duration-500 group-hover:opacity-100">
                <div className="relative inline-flex overflow-hidden rounded-full">
                  <span className="absolute inset-[-2px] rounded-full accent-gradient animate-gradient-shift bg-300" />
                  <span className="relative inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm text-bg shadow-lg shadow-black/15">
                    View <span className="font-display italic">{project.title}</span>
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
