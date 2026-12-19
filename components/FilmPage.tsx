"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import SlideVideo, { useSoundUnlocked } from "./SlideVideo";
import type { Lang } from "@/lib/content";
import { fullParams, isVimeo, trailerParams, vimeoPlayerSrc, type Film } from "@/lib/films";

type Props = { film: Film; lang: Lang; back: string; watch: string };

export default function FilmPage({ film, lang, back, watch }: Props) {
  const router = useRouter();
  const unlocked = useSoundUnlocked();
  const [full, setFull] = useState(false);
  const [startAt, setStartAt] = useState(0);
  const fs = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const r = JSON.parse(sessionStorage.getItem("jh-resume") ?? "null");
      if (r?.slug === film.slug && Date.now() - r.at < 10000) setStartAt(r.t);
    } catch {}
  }, [film.slug]);

  const goBack = useCallback(() => {
    if (sessionStorage.getItem("jh-nav") === "1") router.back();
    else router.push("/#films");
  }, [router]);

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
      else goBack();
    };
    document.addEventListener("fullscreenchange", onChange);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      window.removeEventListener("keydown", onKey);
    };
  }, [full, exitFull, goBack]);

  return (
    <main className="jh-root">
      <header className="jh-header">
        <div className="jh-brand">
          <a className="jh-logo" href="/">
            <img src="/media/logo.png" alt="JIMMY FILMS" />
          </a>
        </div>
      </header>
      <div className="jh-strip">
        <section className="jh-panel jh-films" aria-label={film.title} style={{ "--i": 0 } as CSSProperties}>
          <div className="jh-films-copy">
            <div className="jh-films-top">
              <button type="button" className="jh-back" onClick={goBack}>
                ← {back}
              </button>
            </div>
            <article className="jh-detail">
              <div className={`jh-trailer ${film.aspectRatio < 1 ? "tall" : ""}`} style={{ aspectRatio: film.aspectRatio }}>
                {isVimeo(film.trailerAsset) ? (
                  <iframe src={vimeoPlayerSrc(film.trailerAsset, trailerParams)} title={film.title} allow="autoplay; fullscreen; picture-in-picture" />
                ) : (
                  <SlideVideo src={film.trailerAsset} poster={film.thumbnail} sound={unlocked} startAt={startAt} />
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
          </div>
          {full &&
            film.vimeoUrl &&
            createPortal(
              <div ref={fs} className="jh-fs">
                <iframe src={vimeoPlayerSrc(film.vimeoUrl, fullParams)} title={film.title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
                <button type="button" className="jh-fs-close" onClick={exitFull} aria-label="Close">✕</button>
              </div>,
              document.body,
            )}
        </section>
      </div>
    </main>
  );
}
