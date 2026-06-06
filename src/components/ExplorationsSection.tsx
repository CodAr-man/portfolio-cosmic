import { motion } from "framer-motion";
import type { MouseEvent, RefObject } from "react";

import { explorations } from "../content";
import { PillButton } from "./PillButton";

type ExplorationItem = (typeof explorations)[number];

type ExplorationsSectionProps = {
  sectionRef: RefObject<HTMLElement>;
  pinnedRef: RefObject<HTMLDivElement>;
  onOpen: (item: ExplorationItem) => (event: MouseEvent<HTMLButtonElement>) => void;
};

export function ExplorationsSection({
  sectionRef,
  pinnedRef,
  onOpen,
}: ExplorationsSectionProps) {
  return (
    <section
      id="explorations"
      ref={sectionRef}
      className="relative min-h-[300vh] bg-bg"
    >
      <div
        ref={pinnedRef}
        className="pointer-events-none relative z-10 flex h-screen items-center justify-center px-6 md:px-10 lg:px-16"
      >
        <div className="pointer-events-auto max-w-xl text-center">
          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-muted">
            Explorations
          </p>
          <h2 className="text-4xl tracking-tight text-text-primary md:text-6xl">
            Visual <span className="font-display italic">playground</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-muted md:text-base">
            Sketches, motion studies, and tactile experiments that let ideas breathe
            before they harden into systems.
          </p>
          <div className="mt-10">
            <PillButton label="Dribbble" href="https://dribbble.com" icon="↗" />
          </div>
        </div>
      </div>

      <div className="absolute inset-0 z-20 mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16">
        <div className="grid min-h-[300vh] grid-cols-1 gap-16 py-[18vh] md:grid-cols-2 md:gap-40">
          <div className="parallax-left flex flex-col items-center gap-16 md:pt-[16vh]">
            {explorations.slice(0, 3).map((item, index) => (
              <motion.button
                key={item.title}
                type="button"
                onClick={onOpen(item)}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.1,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                viewport={{ once: true, margin: "-120px" }}
                className="parallax-card group relative aspect-square w-full max-w-[320px] overflow-hidden rounded-[32px] border border-stroke bg-surface shadow-ambient"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/5 to-black/75" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-left">
                  <p className="text-xs uppercase tracking-[0.3em] text-white/55">
                    Exploration {index + 1}
                  </p>
                  <h3 className="mt-3 text-2xl text-white">{item.title}</h3>
                </div>
              </motion.button>
            ))}
          </div>

          <div className="parallax-right flex flex-col items-center gap-16 pt-[8vh] md:pt-[34vh]">
            {explorations.slice(3).map((item, index) => (
              <motion.button
                key={item.title}
                type="button"
                onClick={onOpen(item)}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.1,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                viewport={{ once: true, margin: "-120px" }}
                className="parallax-card group relative aspect-square w-full max-w-[320px] overflow-hidden rounded-[32px] border border-stroke bg-surface shadow-ambient"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/5 to-black/75" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-left">
                  <p className="text-xs uppercase tracking-[0.3em] text-white/55">
                    Exploration {index + 4}
                  </p>
                  <h3 className="mt-3 text-2xl text-white">{item.title}</h3>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
