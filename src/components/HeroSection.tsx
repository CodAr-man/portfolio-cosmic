import { VideoBackground } from "./VideoBackground";
import { PillButton } from "./PillButton";

type HeroSectionProps = {
  roleIndex: number;
  activeRole: string;
  onSeeWorks: () => void;
  onReachOut: () => void;
  videoSource: string;
};

export function HeroSection({
  roleIndex,
  activeRole,
  onSeeWorks,
  onReachOut,
  videoSource,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-28 text-center md:px-10 lg:px-16"
    >
      <VideoBackground src={videoSource} />
      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bg to-transparent" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
        <p className="blur-in mb-8 text-xs uppercase tracking-[0.3em] text-muted">
          Collection &apos;26
        </p>
        <h1 className="name-reveal mb-6 font-display text-6xl italic leading-[0.9] tracking-tight text-text-primary sm:text-7xl md:text-8xl lg:text-9xl">
          Michael Smith
        </h1>
        <p className="blur-in mb-6 text-lg text-text-primary/85 sm:text-xl md:text-2xl">
          A{" "}
          <span
            key={roleIndex}
            className="inline-block animate-role-fade-in font-display italic text-text-primary"
          >
            {activeRole}
          </span>{" "}
          lives in Chicago.
        </p>
        <p className="blur-in mb-12 max-w-md text-sm leading-7 text-muted md:text-base">
          Designing seamless digital interactions by focusing on the unique
          nuances which bring systems to life.
        </p>

        <div className="blur-in inline-flex flex-col gap-4 sm:flex-row">
          <PillButton label="See Works" variant="solid" onClick={onSeeWorks} />
          <PillButton label="Reach out..." icon="↗" onClick={onReachOut} />
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3">
        <span className="text-xs uppercase tracking-[0.2em] text-muted">Scroll</span>
        <div className="relative h-10 w-px overflow-hidden bg-stroke">
          <span className="accent-gradient absolute left-0 top-0 h-5 w-full animate-scroll-down" />
        </div>
      </div>
    </section>
  );
}
