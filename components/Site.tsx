"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { content, email, reels, socials, type Lang } from "@/lib/content";
import Reel from "./Reel";

const COUNT = 4;
const HASHES = ["", "#films", "#commercial", "#contacts"];

function Panel({ r, title, text, kicker, className, id, active, i }: {
  r: typeof reels.films;
  title: string;
  text: string;
  kicker: string;
  className?: string;
  id: string;
  active: boolean;
  i: number;
}) {
  return (
    <section className={`jh-panel ${className ?? ""}`} id={id} aria-label={title} style={{ "--i": i } as CSSProperties}>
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
  const pos = useRef(0);
  const target = useRef(0);
  const shown = useRef(0);
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined);
  const touchY = useRef<number | null>(null);

  const anchor = useRef(0);
  const offset = useRef(0);
  const committed = useRef(false);

  const snap = useCallback(() => {
    offset.current = 0;
    committed.current = false;
    target.current = anchor.current;
  }, []);

  const go = useCallback((to: number) => {
    anchor.current = Math.max(0, Math.min(COUNT - 1, to));
    offset.current = 0;
    committed.current = true;
    target.current = anchor.current;
    clearTimeout(settle.current);
    settle.current = setTimeout(snap, 80);
  }, [snap]);

  const nudge = useCallback((delta: number) => {
    clearTimeout(settle.current);
    settle.current = setTimeout(snap, 80);
    if (committed.current) return;
    offset.current += delta;
    if (Math.abs(offset.current) > 0.18) {
      go(anchor.current + Math.sign(offset.current));
      return;
    }
    target.current = Math.max(0, Math.min(COUNT - 1, anchor.current + offset.current));
  }, [go, snap]);

  useEffect(() => {
    const i = HASHES.indexOf(location.hash);
    if (i > 0) pos.current = target.current = anchor.current = i;

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const k = 1 - Math.exp(-((now - last) / 1000) * 6);
      last = now;
      const diff = target.current - pos.current;
      pos.current = Math.abs(diff) < 0.0005 ? target.current : pos.current + diff * k;
      root.current?.style.setProperty("--p", pos.current.toFixed(4));
      const idx = Math.round(pos.current);
      if (idx !== shown.current) {
        shown.current = idx;
        setIndex(idx);
        history.replaceState(null, "", location.pathname + HASHES[idx]);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    shown.current = Math.round(pos.current);
    setTimeout(() => setIndex(shown.current), 0);

    const onWheel = (e: WheelEvent) => {
      nudge(e.deltaY / (window.innerHeight * 0.9));
    };
    const onKey = (e: KeyboardEvent) => {
      const step = ["ArrowRight", "ArrowDown", "PageDown"].includes(e.key) ? 1 : ["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key) ? -1 : 0;
      if (step) go(anchor.current + step);
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(settle.current);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
    };
  }, [go, nudge]);

  return (
    <main
      ref={root}
      className="jh-root"
      onTouchStart={(e) => (touchY.current = e.touches[0].clientY)}
      onTouchMove={(e) => {
        if (touchY.current === null) return;
        const y = e.touches[0].clientY;
        nudge((touchY.current - y) / window.innerHeight);
        touchY.current = y;
      }}
      onTouchEnd={() => {
        touchY.current = null;
        snap();
      }}
    >
      <header className="jh-header">
        <div className="jh-brand">
          <a className="jh-logo" href="#" onClick={(e) => (e.preventDefault(), go(0))}>
            <img src="/media/logo.png" alt="JIMMY FILMS" />
          </a>
          <span className="jh-badge">NEW WEBSITE</span>
        </div>
        <nav className="jh-header-nav" aria-label="Sections">
          {t.nav.map((label, i) => (
            <a
              key={label}
              href={HASHES[i + 1]}
              className={index === i + 1 ? "active" : ""}
              onClick={(e) => (e.preventDefault(), go(i + 1))}
            >
              {label}
            </a>
          ))}
        </nav>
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

        <Panel id="films" className="jh-films" r={reels.films} {...t.films} kicker="01" active={index === 1} i={1} />
        <Panel id="commercial" className="jh-commercial" r={reels.commercial} {...t.commercial} kicker="02" active={index === 2} i={2} />

        <section className="jh-panel jh-contact" id="contacts" aria-label="Contacts" style={{ "--i": 3 } as CSSProperties}>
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
            <button type="button" className={`jh-dot ${index === i ? "on" : ""}`} aria-label={label} onClick={() => go(i)} />
            <span className={index === i ? "shown" : ""}>{label}</span>
          </div>
        ))}
      </div>

      <div className="jh-progress">
        <span>0{index + 1} / 0{COUNT}</span>
        <span>{t.scroll}</span>
      </div>
      <div className="jh-controls">
        <button aria-label="Previous section" disabled={index === 0} onClick={() => go(index - 1)}>←</button>
        <button aria-label="Next section" disabled={index === COUNT - 1} onClick={() => go(index + 1)}>→</button>
      </div>
    </main>
  );
}
