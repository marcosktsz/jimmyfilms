"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import type { Lang } from "@/lib/content";
import { fullParams, isVimeo, trailerParams, vimeoPlayerSrc, type Film } from "@/lib/films";

type Props = { title: string; watch: string; films: readonly Film[]; lang: Lang; i: number };

export default function Films({ title, watch, films, lang, i }: Props) {
  const [open, setOpen] = useState<number | null>(null);
  const [full, setFull] = useState(false);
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

  const film = open !== null ? films[open] : null;

  return (
    <section className="jh-panel jh-films" aria-label={title} style={{ "--i": i } as CSSProperties}>
      <div className="jh-films-copy">
        <div className="jh-films-top">
          <div className="jh-panel-kicker">01 / JIMMY SELECTED WORK</div>
          {film && (
            <button type="button" className="jh-back" onClick={() => setOpen(null)}>
              ← {title}
            </button>
          )}
        </div>

        {film ? (
          <article className="jh-detail" key={film.slug}>
            <div className="jh-trailer" style={{ aspectRatio: film.aspectRatio }}>
              {isVimeo(film.trailerAsset) ? (
                <iframe
                  src={vimeoPlayerSrc(film.trailerAsset, trailerParams)}
                  title={film.title}
                  allow="autoplay; fullscreen; picture-in-picture"
                />
              ) : (
                <video src={film.trailerAsset} poster={film.thumbnail} autoPlay muted loop playsInline />
              )}
              <button type="button" className="jh-trailer-hit" onClick={() => setFull(true)} aria-label={`${watch}: ${film.title}`}>
                <span>
                  {watch} <i>↗</i>
                </span>
              </button>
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
            </div>
            <div className="jh-bento">
              {films.map((f, n) => (
                <button key={f.slug} type="button" className={`jh-tile jh-tile-${n + 1}`} onClick={() => setOpen(n)} aria-label={f.title}>
                  <img className="jh-tile-glow" src={f.thumbnail} alt="" aria-hidden loading="lazy" />
                  <span className="jh-tile-card">
                    <img className="jh-tile-thumb" src={f.thumbnail} alt="" loading="lazy" />
                    <span className="jh-tile-index">{String(n + 1).padStart(2, "0")}</span>
                    <h3>{f.title}</h3>
                  </span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {full &&
        film &&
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
