"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

export function useSoundUnlocked() {
  const [unlocked, setUnlocked] = useState(false);
  useEffect(() => {
    if (navigator.userActivation?.hasBeenActive) return setUnlocked(true);
    const on = () => setUnlocked(true);
    window.addEventListener("pointerdown", on, { once: true });
    window.addEventListener("keydown", on, { once: true });
    return () => {
      window.removeEventListener("pointerdown", on);
      window.removeEventListener("keydown", on);
    };
  }, []);
  return unlocked;
}

type Props = { src: string; poster: string; className?: string; sound: boolean; startAt?: number };

const FADE_IN = 1400;
const FADE_OUT = 500;

export default function SlideVideo({ src, poster, className, sound, startAt = 0 }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useLayoutEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.play().catch(() => {});
    return () => v.pause();
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || !startAt) return;
    const seek = () => {
      v.currentTime = startAt % (v.duration || startAt + 1);
    };
    if (v.readyState >= 1) seek();
    else v.addEventListener("loadedmetadata", seek, { once: true });
    return () => v.removeEventListener("loadedmetadata", seek);
  }, [startAt]);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    let raf = 0;
    const from = v.muted ? 0 : v.volume;
    const to = sound ? 1 : 0;
    if (sound && v.muted) {
      v.volume = 0;
      v.muted = false;
      v.play().catch(() => {
        v.muted = true;
        v.play().catch(() => {});
      });
      if (v.paused) v.play().catch(() => {});
    }
    const dur = sound ? FADE_IN : FADE_OUT;
    const t0 = performance.now();
    const ramp = (now: number) => {
      const k = Math.max(0, Math.min(1, (now - t0) / dur));
      if (!v.muted) v.volume = Math.max(0, Math.min(1, from + (to - from) * k * k));
      if (k < 1) raf = requestAnimationFrame(ramp);
      else if (!sound) v.muted = true;
    };
    raf = requestAnimationFrame(ramp);
    return () => cancelAnimationFrame(raf);
  }, [sound]);

  return <video ref={ref} className={className} src={src} poster={poster} autoPlay muted loop playsInline />;
}
