import { motion } from "framer-motion";

import { journalEntries } from "../content";
import { SectionHeader } from "./SectionHeader";

type JournalSectionProps = {
  onViewAll: () => void;
};

export function JournalSection({ onViewAll }: JournalSectionProps) {
  return (
    <section id="journal" className="scroll-mt-28 bg-bg py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Journal"
          title="Recent"
          accent="thoughts"
          description="Observations on making products feel human, cinematic, and unmistakably alive."
          action={
            <button
              type="button"
              onClick={onViewAll}
              className="group relative hidden overflow-hidden rounded-full md:inline-flex"
            >
              <span className="absolute inset-[-2px] rounded-full accent-gradient opacity-0 transition duration-300 group-hover:opacity-100" />
              <span className="relative inline-flex items-center gap-2 rounded-full border border-stroke bg-bg px-5 py-3 text-sm text-text-primary">
                View all <span aria-hidden="true">↗</span>
              </span>
            </button>
          }
        />

        <div className="space-y-4">
          {journalEntries.map((entry, index) => (
            <motion.article
              key={entry.title}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.08,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              viewport={{ once: true, margin: "-120px" }}
              className="group flex flex-col gap-4 rounded-[40px] border border-stroke bg-surface/30 p-4 transition duration-300 hover:bg-surface sm:flex-row sm:items-center sm:gap-6 sm:rounded-full"
            >
              <div className="h-24 w-full overflow-hidden rounded-[28px] sm:w-36 sm:rounded-full">
                <img
                  src={entry.image}
                  alt={entry.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-lg text-text-primary md:text-xl">{entry.title}</h3>

                <div className="flex items-center gap-4 text-sm text-muted">
                  <span>{entry.readTime}</span>
                  <span className="h-1 w-1 rounded-full bg-muted" />
                  <span>{entry.date}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
