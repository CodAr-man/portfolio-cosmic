import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { LOADING_WORDS } from "../content";

type LoadingScreenProps = {
  onComplete: () => void;
};

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const completedRef = useRef(false);
  // Use a ref for onComplete to avoid restarting the animation on every parent re-render
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    let frame = 0;
    let timeoutId = 0;
    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp;
      }

      const progress = Math.min((timestamp - startTime) / 2700, 1);
      setCount(Math.round(progress * 100));

      if (progress < 1) {
        frame = window.requestAnimationFrame(animate);
        return;
      }

      if (!completedRef.current) {
        completedRef.current = true;
        timeoutId = window.setTimeout(() => onCompleteRef.current(), 400);
      }
    };

    frame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timeoutId);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setWordIndex((current) => (current + 1) % LOADING_WORDS.length);
    }, 900);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col justify-between bg-bg p-6 md:p-10">
      <motion.p
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        className="text-xs uppercase tracking-[0.3em] text-muted"
      >
        Portfolio
      </motion.p>

      <div className="flex flex-1 items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.h1
            key={LOADING_WORDS[wordIndex]}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-center font-display text-4xl italic text-text-primary/80 sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {LOADING_WORDS[wordIndex]}
          </motion.h1>
        </AnimatePresence>
      </div>

      <div className="flex items-end justify-end">
        <p className="font-display text-6xl tabular-nums text-text-primary sm:text-7xl md:text-8xl lg:text-9xl">
          {String(count).padStart(3, "0")}
        </p>
      </div>

      <div className="mt-6 h-[3px] w-full overflow-hidden bg-stroke/50">
        <div
          className="accent-gradient h-full origin-left shadow-[0_0_8px_rgba(137,170,204,0.35)]"
          style={{ transform: `scaleX(${count / 100})` }}
        />
      </div>
    </div>
  );
}
