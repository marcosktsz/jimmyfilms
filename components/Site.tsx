"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { content, email, reels, socials, type Lang } from "@/lib/content";
import { films } from "@/lib/films";
import Films from "./Films";
import Reel from "./Reel";

const COUNT = 4;
const HASHES = ["", "#films", "#commercial", "#contacts"];

function Panel({ r, title, text, kicker, className, active, i }: {
  r: typeof reels.commercial;
  title: string;
  text: string;
  kicker: string;
  className?: string;
  active: boolean;
  i: number;
}) {
  return (
    <section className={`jh-panel ${className ?? ""}`} aria-label={title} style={{ "--i": i } as CSSProperties}>
      <Reel items={r.items} active={active} />
      <div className="jh-panel-shading" />
      <div className="jh-film-glass" />
      <div className="jh-panel-copy">
        <div className="jh-panel-kicker">{kicker} / JIMMY SELECTED WORK</div>
        <div className="jh-panel-bottom">
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="jh-selected">
            {r.titles.map((t, i) => (
              <span key={t}>
                {i > 0 && <br />}
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Site({ lang }: { lang: Lang }) {
  const t = content[lang];
  const [index, setIndex] = useState(0);
  const root = useRef<HTMLElement>(null);
  const sections = useRef<HTMLDivElement>(null);
  const goRef = useRef<((to: number) => void) | null>(null);

  useEffect(() => {
    const GLIDE = 900;
    const vh = () => window.innerHeight;
    let anchor = 0;
    let shown = -1;
    let committed = false;
    let lockUntil = 0;
    let lastWheel = 0;
    let lastAbs = 0;
    let acc = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const go = (to: number) => {
      anchor = Math.max(0, Math.min(COUNT - 1, to));
      committed = true;
      lockUntil = performance.now() + GLIDE;
      window.scrollTo({ top: anchor * vh(), behavior: "smooth" });
    };

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const onScroll = () => {
      const p = window.scrollY / vh();
      if (!coarse) root.current?.style.setProperty("--p", p.toFixed(4));
      const idx = Math.max(0, Math.min(COUNT - 1, Math.round(p)));
      if (idx !== shown) {
        shown = idx;
        setIndex(idx);
        history.replaceState(null, "", location.pathname + HASHES[idx]);
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        const now = performance.now();
        if (now < lockUntil) return;
        const q = window.scrollY / vh();
        const nearest = Math.round(q);
        if (Math.abs(q - nearest) < 0.002) {
          anchor = nearest;
          return;
        }
        if (now < lockUntil + 600) return go(anchor);
        go(Math.abs(q - anchor) < 0.25 ? nearest : q > anchor ? Math.ceil(q) : Math.floor(q));
      }, 140);
    };

    const start = Math.max(0, HASHES.indexOf(location.hash));
    window.scrollTo({ top: start * vh(), behavior: "instant" });
    anchor = start;
    onScroll();

    const modalOpen = () => !!document.querySelector(".jh-fs");
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return;
      e.preventDefault();
      if (modalOpen()) return;
      const now = performance.now();
      const abs = Math.abs(e.deltaY);
      const gap = now - lastWheel;
      const prev = lastAbs;
      lastWheel = now;
      lastAbs = abs;
      if (gap > 120) acc = 0;
      if (now < lockUntil) return;
      if (committed) {
        if (gap < 100 && abs <= prev * 1.15) return;
        committed = false;
        acc = 0;
      }
      acc += e.deltaY;
      if (Math.abs(acc) < 30) return;
      go(anchor + Math.sign(acc));
      acc = 0;
    };
    const onKey = (e: KeyboardEvent) => {
      if (modalOpen()) return;
      const down = ["ArrowDown", "ArrowRight", "PageDown", " "].includes(e.key);
      const up = ["ArrowUp", "ArrowLeft", "PageUp"].includes(e.key);
      if (!down && !up) return;
      e.preventDefault();
      if (performance.now() >= lockUntil) go(anchor + (down ? 1 : -1));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    goRef.current = go;
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const goTo = (i: number) => goRef.current?.(i);

  return (
    <>
    <main ref={root} className="jh-root">
      <header className="jh-header">
        <div className="jh-brand">
          <a className="jh-logo" href="#" onClick={(e) => (e.preventDefault(), goTo(0))}>
            <img src="/media/logo.png" alt="JIMMY FILMS" />
          </a>
        </div>
      </header>

      <div className="jh-strip">
        <section className="jh-panel jh-opening" aria-label="Jimmy Films showreel" style={{ "--i": 0 } as CSSProperties}>
          <video
            src="/media/hero.mp4"
            poster="/media/films-1.jpg"
            muted
            playsInline
            autoPlay
            loop
            preload="metadata"
            className="jh-hero-video"
          />
          <div className="jh-hero-cover" />
          <div className="jh-film-glass" />
          <div className="jh-hero-content">
            <span className="jh-kicker">{t.kicker}</span>
            <div className="jh-hero-bottom">
              <div>
                <h1>JIMMY FILMS</h1>
                <p>FILMS <span>/</span> COMMERCIAL</p>
              </div>
              <div className="jh-hero-index">SHOWREEL<br />2026</div>
            </div>
          </div>
        </section>

        <Films title={t.films.title} watch={t.films.watch} films={films} lang={lang} i={1} />
        <Panel className="jh-commercial" r={reels.commercial} {...t.commercial} kicker="02" active={index === 2} i={2} />

        <section className="jh-panel jh-contact" aria-label="Contacts" style={{ "--i": 3 } as CSSProperties}>
          <div className="jh-panel-kicker">03 / JIMMY FILMS / CONTACTS</div>
          <div className="jh-contact-main">
            <h2>{t.contact.title}</h2>
            <p>{t.contact.text}</p>
            <a href={`mailto:${email}`} className="jh-email">{email} <span>↗</span></a>
          </div>
          <footer className="jh-footer">
            <span>© 2026 JIMMY FILMS</span>
            <div>
              <a href={socials.instagram} target="_blank" rel="noopener noreferrer">INSTAGRAM</a>
              <a href={socials.youtube} target="_blank" rel="noopener noreferrer">YOUTUBE</a>
            </div>
            <span>INDEPENDENT FILM PRACTICE</span>
          </footer>
        </section>
      </div>

      <div className="jh-pagination" aria-label="Navigate sections">
        {t.sections.map((label, i) => (
          <div className="jh-page-indicator" key={label}>
            <button type="button" className={`jh-dot ${index === i ? "on" : ""}`} aria-label={label} onClick={() => goTo(i)} />
            <span className={index === i ? "shown" : ""}>{label}</span>
          </div>
        ))}
      </div>

      <div className="jh-progress">
        <span>0{index + 1} / 0{COUNT}</span>
      </div>
    </main>
    <div ref={sections} aria-hidden>
      {Array.from({ length: COUNT }, (_, i) => (
        <div key={i} className="jh-snap" />
      ))}
    </div>
    </>
  );
}
