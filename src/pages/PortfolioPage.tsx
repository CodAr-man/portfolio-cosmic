import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type MouseEvent, useEffect, useLayoutEffect, useRef, useState } from "react";

import { ContactSection } from "../components/ContactSection";
import { CustomCursor } from "../components/CustomCursor";
import { ExplorationsSection } from "../components/ExplorationsSection";
import { HeroSection } from "../components/HeroSection";
import { JournalSection } from "../components/JournalSection";
import { LoadingScreen } from "../components/LoadingScreen";
import { SelectedWorkSection } from "../components/SelectedWorkSection";
import { StatsSection } from "../components/StatsSection";
import { HLS_SOURCE, NAV_ITEMS, ROLES, explorations } from "../content";
import { cn } from "../lib/cn";

gsap.registerPlugin(ScrollTrigger);

const sectionToNavTarget: Record<string, (typeof NAV_ITEMS)[number]["target"]> = {
  home: "home",
  "selected-work": "selected-work",
  journal: "selected-work",
  explorations: "selected-work",
  stats: "stats",
  contact: "stats",
};

export function PortfolioPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeSection, setActiveSection] =
    useState<(typeof NAV_ITEMS)[number]["target"]>("home");
  const [activeExploration, setActiveExploration] = useState<
    (typeof explorations)[number] | null
  >(null);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const explorationsRef = useRef<HTMLElement | null>(null);
  const pinnedRef = useRef<HTMLDivElement | null>(null);
  const marqueeRef = useRef<HTMLDivElement | null>(null);

  const activeRole = ROLES[roleIndex];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % ROLES.length);
    }, 2000);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 100);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = ["home", "selected-work", "journal", "explorations", "stats", "contact"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section instanceof HTMLElement);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry) {
          setActiveSection(sectionToNavTarget[visibleEntry.target.id] ?? "home");
        }
      },
      {
        threshold: [0.2, 0.45, 0.7],
        rootMargin: "-40% 0px -40% 0px",
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!activeExploration) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveExploration(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeExploration]);

  useLayoutEffect(() => {
    if (isLoading) {
      return;
    }

    const context = gsap.context(() => {
      const introTimeline = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      introTimeline
        .fromTo(
          ".name-reveal",
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 1.2, delay: 0.1 },
        )
        .fromTo(
          ".blur-in",
          { opacity: 0, filter: "blur(10px)", y: 20 },
          {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            duration: 1,
            stagger: 0.1,
          },
          "<0.2",
        );

      if (explorationsRef.current && pinnedRef.current) {
        ScrollTrigger.create({
          trigger: explorationsRef.current,
          start: "top top",
          end: "bottom bottom",
          pin: pinnedRef.current,
          pinSpacing: false,
        });

        gsap.to(".parallax-left", {
          yPercent: -18,
          ease: "none",
          scrollTrigger: {
            trigger: explorationsRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".parallax-right", {
          yPercent: 18,
          ease: "none",
          scrollTrigger: {
            trigger: explorationsRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.utils.toArray<HTMLElement>(".parallax-card").forEach((card, index) => {
          gsap.to(card, {
            yPercent: index % 2 === 0 ? -8 : 12,
            rotation: index % 2 === 0 ? -4 : 4,
            ease: "none",
            scrollTrigger: {
              trigger: explorationsRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });
      }

      if (marqueeRef.current) {
        gsap.to(marqueeRef.current, {
          xPercent: -50,
          duration: 40,
          ease: "none",
          repeat: -1,
        });
      }
    }, rootRef);

    return () => context.revert();
  }, [isLoading]);

  const handleScrollTo = (target: string) => {
    document.getElementById(target)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleExplorationOpen =
    (item: (typeof explorations)[number]) => (event: MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
      setActiveExploration(item);
    };

  return (
    <>
      <CustomCursor />
      {isLoading ? <LoadingScreen onComplete={() => setIsLoading(false)} /> : null}

      <div ref={rootRef} className="relative overflow-x-hidden bg-bg text-text-primary">
        <header className="fixed left-0 right-0 top-0 z-50 flex justify-center px-4 pt-4 md:pt-6">
          <div
            className={cn(
              "inline-flex items-center rounded-full border border-white/10 bg-surface px-2 py-2 backdrop-blur-md transition duration-300",
              hasScrolled ? "shadow-md shadow-black/10" : "",
            )}
          >
            <button
              type="button"
              onClick={() => handleScrollTo("home")}
              className="group relative flex h-9 w-9 items-center justify-center rounded-full bg-[linear-gradient(90deg,#89AACC_0%,#4E85BF_100%)] p-[1px] transition duration-300 hover:scale-110 hover:bg-[linear-gradient(90deg,#4E85BF_0%,#89AACC_100%)]"
              aria-label="Go to top"
            >
              <span className="flex h-full w-full items-center justify-center rounded-full bg-bg font-display text-[13px] italic text-text-primary">
                JA
              </span>
            </button>

            <span className="mx-1 hidden h-5 w-px bg-stroke md:block" />

            <nav className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => handleScrollTo(item.target)}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-xs transition duration-300 sm:px-4 sm:py-2 sm:text-sm",
                    activeSection === item.target
                      ? "bg-stroke/50 text-text-primary"
                      : "text-muted hover:bg-stroke/50 hover:text-text-primary",
                  )}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <span className="mx-1 hidden h-5 w-px bg-stroke md:block" />

            <button
              type="button"
              onClick={() => handleScrollTo("contact")}
              className="group relative inline-flex overflow-hidden rounded-full"
            >
              <span className="absolute inset-[-2px] rounded-full accent-gradient opacity-0 transition duration-300 group-hover:opacity-100" />
              <span className="relative inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1.5 text-xs text-text-primary backdrop-blur-md sm:px-4 sm:py-2 sm:text-sm">
                Say hi <span aria-hidden="true">↗</span>
              </span>
            </button>
          </div>
        </header>

        <main>
          <HeroSection
            roleIndex={roleIndex}
            activeRole={activeRole}
            onSeeWorks={() => handleScrollTo("selected-work")}
            onReachOut={() => handleScrollTo("contact")}
            videoSource={HLS_SOURCE}
          />
          <SelectedWorkSection onViewAll={() => handleScrollTo("journal")} />
          <JournalSection onViewAll={() => handleScrollTo("explorations")} />
          <ExplorationsSection
            sectionRef={explorationsRef}
            pinnedRef={pinnedRef}
            onOpen={handleExplorationOpen}
          />
          <StatsSection />
          <ContactSection marqueeRef={marqueeRef} videoSource={HLS_SOURCE} />
        </main>

        <AnimatePresence>
          {activeExploration ? (
            <motion.div
              className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/80 px-6 py-10 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveExploration(null)}
            >
              <motion.div
                initial={{ scale: 0.94, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.94, opacity: 0, y: 20 }}
                transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                className="relative w-full max-w-4xl overflow-hidden rounded-[36px] border border-white/10 bg-surface"
                onClick={(event) => event.stopPropagation()}
              >
                <img
                  src={activeExploration.image}
                  alt={activeExploration.title}
                  className="max-h-[75vh] w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                      Expanded View
                    </p>
                    <h3 className="mt-2 text-2xl">{activeExploration.title}</h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveExploration(null)}
                    className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white transition duration-300 hover:bg-white/15"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </>
  );
}
