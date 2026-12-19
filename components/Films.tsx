"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import SlideVideo from "./SlideVideo";
import { createPortal } from "react-dom";
import type { Lang } from "@/lib/content";
import { fullParams, isVimeo, trailerParams, vimeoPlayerSrc, type Film } from "@/lib/films";

type Props = { title: string; watch: string; films: readonly Film[]; lang: Lang; i: number };

export default function Films({ title, watch, films, lang, i }: Props) {
  const [open, setOpen] = useState<number | null>(null);
  const [full, setFull] = useState(false);
  const [start, setStart] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const resume = useRef(0);
  const [unlocked, setUnlocked] = useState(false);
  const [playing, setPlaying] = useState(0);
  const [mounted, setMounted] = useState<number[]>([0]);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const fs = useRef<HTMLDivElement>(null);

  const exitFull = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen();
    setFull(false);
  }, []);

  useEffect(() => {
    if (full) fs.current?.requestFullscreen?.().catch(() => {});
  }, [full]);

  useEffect(() => {
    const onChange = () => {
      if (!document.fullscreenElement) setFull(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (full) exitFull();
      else setOpen(null);
    };
    document.addEventListener("fullscreenchange", onChange);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      window.removeEventListener("keydown", onKey);
    };
  }, [full, exitFull]);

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

  const last = Math.max(0, films.length - 4);
  const step = (dir: number) => setStart((v) => Math.max(0, Math.min(last, v + dir)));
  const film = open !== null ? films[open] : null;

  return (
    <section className="jh-panel jh-films" aria-label={title} style={{ "--i": i } as CSSProperties}>
      <div className="jh-films-copy">
        <div className="jh-films-top">
          {film && (
            <button type="button" className="jh-back" onClick={() => setOpen(null)}>
              ← {title}
            </button>
          )}
        </div>

        {film ? (
          <article className="jh-detail" key={film.slug}>
            <div className={`jh-trailer ${film.aspectRatio < 1 ? "tall" : ""}`} style={{ aspectRatio: film.aspectRatio }}>
              {isVimeo(film.trailerAsset) ? (
                <iframe
                  src={vimeoPlayerSrc(film.trailerAsset, trailerParams)}
                  title={film.title}
                  allow="autoplay; fullscreen; picture-in-picture"
                />
              ) : (
                <SlideVideo src={film.trailerAsset} poster={film.thumbnail} sound={unlocked} startAt={resume.current} />
              )}
              {film.vimeoUrl && (
                <button type="button" className="jh-trailer-hit" onClick={() => setFull(true)} aria-label={`${watch}: ${film.title}`}>
                  <span>
                    {watch} <i>↗</i>
                  </span>
                </button>
              )}
            </div>
            <div className="jh-bio">
              <span className="jh-bio-meta">{`${film.year} · ${film.runtimeMin} MIN`}</span>
              <h3>{film.title}</h3>
              <p>{film.bio[lang]}</p>
            </div>
          </article>
        ) : (
          <>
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
                    onPointerEnter={(e) => e.pointerType === "mouse" && setHover(n)}
                    onPointerLeave={() => setHover(null)}
                    onClick={(e) => {
                      if (drag.current?.moved) return;
                      resume.current = e.currentTarget.querySelector("video")?.currentTime ?? 0;
                      setOpen(n);
                    }}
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
          </>
        )}
      </div>

      {full &&
        film?.vimeoUrl &&
        createPortal(
          <div ref={fs} className="jh-fs">
            <iframe src={vimeoPlayerSrc(film.vimeoUrl, fullParams)} title={film.title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
            <button type="button" className="jh-fs-close" onClick={exitFull} aria-label="Close">✕</button>
          </div>,
          document.body,
        )}
    </section>
  );
}
