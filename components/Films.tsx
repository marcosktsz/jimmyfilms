"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useRouter } from "next/navigation";
import SlideVideo, { useSoundUnlocked } from "./SlideVideo";
import type { Lang } from "@/lib/content";
import { isVimeo, type Film } from "@/lib/films";

type Props = { title: string; films: readonly Film[]; lang: Lang; i: number };

export default function Films({ title, films, lang, i }: Props) {
  const router = useRouter();
  const unlocked = useSoundUnlocked();
  const [start, setStart] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [playing, setPlaying] = useState(0);
  const [mounted, setMounted] = useState<number[]>([0]);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);

  const last = films.length - 1;

  useEffect(() => {
    const saved = Number(sessionStorage.getItem("jh-car"));
    if (saved > 0) {
      const n = Math.min(last, saved);
      setStart(n);
      setPlaying(n);
      setMounted([n]);
    }
  }, [last]);

  const target = hover ?? start;
  useEffect(() => {
    if (target === playing) {
      const id = setTimeout(() => setMounted([playing]), 700);
      return () => clearTimeout(id);
    }
    setMounted((m) => (m.includes(target) ? m : [...m, target]));
    const id = setTimeout(() => setPlaying(target), hover !== null ? 220 : 380);
    return () => clearTimeout(id);
  }, [target, playing, hover]);

  const step = (dir: number) =>
    setStart((v) => {
      const n = Math.max(0, Math.min(last, v + dir));
      sessionStorage.setItem("jh-car", String(n));
      return n;
    });

  const open = (e: React.MouseEvent<HTMLButtonElement>, slug: string) => {
    if (drag.current?.moved) return;
    sessionStorage.setItem("jh-resume", JSON.stringify({ slug, t: e.currentTarget.querySelector("video")?.currentTime ?? 0, at: Date.now() }));
    sessionStorage.setItem("jh-nav", "1");
    router.push(`/films/${slug}`);
  };

  return (
    <section className="jh-panel jh-films" aria-label={title} style={{ "--i": i } as CSSProperties}>
      <div className="jh-films-copy">
        <div className="jh-films-top" />
        <div className="jh-films-head">
          <h2>{title}</h2>
          <div className="jh-car-nav">
            <button type="button" className="jh-more" onClick={() => step(-1)} disabled={start === 0} aria-label="Previous">←</button>
            <button type="button" className="jh-more" onClick={() => step(1)} disabled={start >= last} aria-label="Next">→</button>
          </div>
        </div>
        <div
          className="jh-car"
          onPointerDown={(e) => (drag.current = { x: e.clientX, moved: false })}
          onPointerUp={(e) => {
            const d = drag.current;
            if (d && Math.abs(e.clientX - d.x) > 40) {
              d.moved = true;
              step(e.clientX < d.x ? 1 : -1);
            }
          }}
        >
          {films.map((f, n) => {
            const d = n - start;
            const cls = d < 0 || d > 3 ? "dx" : `d${d}`;
            return (
              <button
                key={f.slug}
                type="button"
                className={`jh-tile jh-slide ${cls}`}
                tabIndex={cls === "dx" ? -1 : 0}
                aria-label={f.title}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") {
                    setHover(n);
                    router.prefetch(`/films/${f.slug}`);
                  }
                }}
                onPointerLeave={() => setHover(null)}
                onClick={(e) => open(e, f.slug)}
              >
                <img className="jh-tile-glow" src={f.thumbnail} alt="" aria-hidden loading="lazy" />
                <span className="jh-tile-card">
                  <img className="jh-tile-thumb" src={f.thumbnail} alt="" loading="lazy" />
                  {mounted.includes(n) && !isVimeo(f.trailerAsset) && <SlideVideo className={`jh-slide-video ${playing === n ? "on" : ""}`} src={f.trailerAsset} poster={f.thumbnail} sound={unlocked && hover !== null && playing === n} />}
                  <span className="jh-tile-index">{String(n + 1).padStart(2, "0")}</span>
                  <h3>{f.title}</h3>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
