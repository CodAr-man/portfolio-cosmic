import { motion } from "framer-motion";
import type { ReactNode } from "react";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  action?: ReactNode;
};

export function SectionHeader({
  eyebrow,
  title,
  accent,
  description,
  action,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
      viewport={{ once: true, margin: "-100px" }}
      className="mb-10 md:mb-14"
    >
      <div className="mb-5 flex items-center gap-3">
        <span className="h-px w-8 bg-stroke" />
        <p className="text-xs uppercase tracking-[0.3em] text-muted">{eyebrow}</p>
      </div>

      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <h2 className="text-4xl tracking-tight text-text-primary md:text-5xl">
            {title} <span className="font-display italic">{accent}</span>
          </h2>
          <p className="max-w-2xl text-sm leading-7 text-muted md:text-base">
            {description}
          </p>
        </div>

        {action}
      </div>
    </motion.div>
  );
}
