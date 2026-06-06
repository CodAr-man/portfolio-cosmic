import Hls from "hls.js";
import { useEffect, useRef } from "react";

import { cn } from "../lib/cn";

type VideoBackgroundProps = {
  src: string;
  className?: string;
  videoClassName?: string;
};

export function VideoBackground({
  src,
  className,
  videoClassName,
}: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    let hls: Hls | null = null;

    const tryPlay = () => {
      void video.play().catch(() => {
        // Autoplay may be deferred until the browser allows playback.
      });
    };

    if (Hls.isSupported()) {
      hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
      });
      hls.loadSource(src);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, tryPlay);
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
      video.addEventListener("loadedmetadata", tryPlay);
    }

    tryPlay();

    return () => {
      video.pause();
      video.removeEventListener("loadedmetadata", tryPlay);

      if (hls) {
        hls.destroy();
      } else {
        video.removeAttribute("src");
        video.load();
      }
    };
  }, [src]);

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className={cn(
          "absolute left-1/2 top-1/2 min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 object-cover",
          videoClassName,
        )}
      />
    </div>
  );
}
