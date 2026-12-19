"use client";

import { useEffect, useRef, useState } from "react";

type Item = { video: string; poster: string };

export default function Reel({ items, active }: { items: Item[]; active: boolean }) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const refs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    refs.current.forEach((v, i) => {
      if (!v) return;
      if (active && i === current) {
        v.currentTime = 0;
        v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
      } else {
        v.pause();
      }
    });
  }, [active, current]);

  const poster = items[0].poster;
  const shown = playing && active;

  return (
    <div className="jh-reel">
      <img className="jh-reel-ambient" src={poster} alt="" />
      {items.map((it, i) => (
        <video
          key={it.video}
          ref={(el) => {
            refs.current[i] = el;
          }}
          src={it.video}
          poster={it.poster}
          playsInline
          muted
          preload="metadata"
          className="jh-reel-layer"
          style={{ opacity: shown && i === current ? 1 : 0 }}
          onEnded={() => setCurrent((c) => (c + 1) % items.length)}
        />
      ))}
      <img className="jh-reel-still" src={items[current].poster} alt="" style={{ opacity: shown ? 0 : 1 }} />
    </div>
  );
}
