import type { RefObject } from "react";

import { VideoBackground } from "./VideoBackground";
import { PillButton } from "./PillButton";
import { socials } from "../content";

type ContactSectionProps = {
  marqueeRef: RefObject<HTMLDivElement>;
  videoSource: string;
};

export function ContactSection({
  marqueeRef,
  videoSource,
}: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-bg pb-8 pt-16 md:pb-12 md:pt-20"
    >
      <VideoBackground src={videoSource} videoClassName="scale-y-[-1]" />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10">
        <div className="overflow-hidden border-y border-white/10 py-5">
          <div
            ref={marqueeRef}
            className="flex w-[200%] items-center gap-6 whitespace-nowrap text-2xl tracking-[0.25em] text-white/20 sm:text-3xl md:text-4xl"
          >
            {Array.from({ length: 10 }, (_, index) => (
              <span key={index}>BUILDING THE FUTURE •</span>
            ))}
            {Array.from({ length: 10 }, (_, index) => (
              <span key={`clone-${index}`}>BUILDING THE FUTURE •</span>
            ))}
          </div>
        </div>

        <div className="mx-auto flex max-w-[1200px] flex-col items-center px-6 py-20 text-center md:px-10 lg:px-16">
          <p className="text-xs uppercase tracking-[0.3em] text-white/55">Contact</p>
          <h2 className="mt-6 max-w-3xl text-4xl tracking-tight text-white sm:text-5xl md:text-6xl">
            Let&apos;s shape the next chapter together.
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-white/65 md:text-base">
            Open for ambitious products, cultural launches, and digital experiences
            that need both elegance and momentum.
          </p>

          <div className="mt-10">
            <PillButton
              label="hello@michaelsmith.com"
              href="mailto:hello@michaelsmith.com"
              icon="↗"
            />
          </div>
        </div>

        <footer className="mx-auto flex max-w-[1200px] flex-col gap-5 border-t border-white/10 px-6 pt-6 text-sm text-white/60 md:flex-row md:items-center md:justify-between md:px-10 lg:px-16">
          <div className="flex flex-wrap items-center gap-4">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="transition duration-300 hover:text-white"
              >
                {social.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 animate-pulse-dot rounded-full bg-emerald-400" />
            <span>Available for projects</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
