"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  poster: string;
  className?: string;
};

/**
 * Background video for the hero. Muted + playsInline so it autoplays on phones.
 * Respects prefers-reduced-motion (stays on the poster frame) and fades in only
 * once playback really started, so there is never a black flash.
 */
export function HeroVideo({ src, poster, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    video.muted = true;

    const sync = () => {
      if (reduce.matches) {
        video.pause();
        setPlaying(false);
      } else {
        video.play().catch(() => setPlaying(false));
      }
    };
    // Autoplay may start before React hydrates and the onPlaying prop is attached.
    const markPlaying = () => {
      if (!video.paused && !reduce.matches) setPlaying(true);
    };
    video.addEventListener("playing", markPlaying);
    video.addEventListener("timeupdate", markPlaying);

    sync();
    markPlaying();
    reduce.addEventListener("change", sync);
    return () => {
      reduce.removeEventListener("change", sync);
      video.removeEventListener("playing", markPlaying);
      video.removeEventListener("timeupdate", markPlaying);
    };
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      data-playing={playing ? "true" : "false"}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
