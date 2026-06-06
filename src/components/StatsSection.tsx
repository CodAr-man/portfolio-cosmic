import { motion } from "framer-motion";

import { stats } from "../content";

export function StatsSection() {
  return (
    <section id="stats" className="scroll-mt-28 bg-bg py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <div className="grid gap-5 md:grid-cols-3">
          {stats.map((stat, index) => (
            <motion.article
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.08,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              viewport={{ once: true, margin: "-120px" }}
              className="rounded-[32px] border border-stroke bg-surface px-7 py-8"
            >
              <p className="font-display text-5xl italic text-text-primary md:text-6xl">
                {stat.value}
              </p>
              <p className="mt-4 text-sm uppercase tracking-[0.3em] text-muted">
                {stat.label}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
