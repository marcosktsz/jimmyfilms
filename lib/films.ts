import type { Lang } from "./content";

export type Localized = Record<Lang, string>;

export type Film = {
  slug: string;
  title: string;
  year: number;
  runtimeMin: number;
  bio: Localized;
  vimeoUrl?: string;
  trailerAsset: string;
  thumbnail: string;
  aspectRatio: number;
};

const placeholderBio: Localized = {
  it: "Descrizione segnaposto. Sostituisci con la sinossi del film, i crediti e le selezioni nei festival.",
  en: "Placeholder description. Replace with the film's synopsis, credits and festival selections.",
};

export const films: Film[] = [
  {
    slug: "come-quando-eravamo-bambini",
    title: "COME QUANDO ERAVAMO BAMBINI",
    year: 2023,
    runtimeMin: 18,
    bio: placeholderBio,
    trailerAsset: "/media/trailers/come-quando-eravamo-bambini.mp4",
    thumbnail: "/media/trailers/come-quando-eravamo-bambini.jpg",
    aspectRatio: 16 / 9,
  },
  {
    slug: "london-farewell",
    title: "LONDON FAREWELL",
    year: 2023,
    runtimeMin: 16,
    bio: placeholderBio,
    trailerAsset: "/media/trailers/london-farewell.mp4",
    thumbnail: "/media/trailers/london-farewell.jpg",
    aspectRatio: 16 / 9,
  },
  {
    slug: "verona-x-brian",
    title: "VERONA X BRIAN",
    year: 2024,
    runtimeMin: 3,
    bio: placeholderBio,
    trailerAsset: "/media/trailers/verona-x-brian.mp4",
    thumbnail: "/media/trailers/verona-x-brian.jpg",
    aspectRatio: 16 / 9,
  },
  {
    slug: "villa-studio",
    title: "VILLA STUDIO",
    year: 2024,
    runtimeMin: 3,
    bio: placeholderBio,
    trailerAsset: "/media/trailers/villa-studio.mp4",
    thumbnail: "/media/trailers/villa-studio.jpg",
    aspectRatio: 16 / 9,
  },
  {
    slug: "lessinia",
    title: "LESSINIA",
    year: 2024,
    runtimeMin: 3,
    bio: placeholderBio,
    trailerAsset: "/media/trailers/lessinia.mp4",
    thumbnail: "/media/trailers/lessinia.jpg",
    aspectRatio: 16 / 9,
  },
  {
    slug: "celeste",
    title: "CELESTE",
    year: 2024,
    runtimeMin: 3,
    bio: placeholderBio,
    trailerAsset: "/media/trailers/celeste.mp4",
    thumbnail: "/media/trailers/celeste.jpg",
    aspectRatio: 1280 / 1080,
  },
  {
    slug: "giada-serio",
    title: "GIADA SERIO",
    year: 2024,
    runtimeMin: 3,
    bio: placeholderBio,
    trailerAsset: "/media/trailers/giada-serio.mp4",
    thumbnail: "/media/trailers/giada-serio.jpg",
    aspectRatio: 9 / 16,
  },
  {
    slug: "verona-timelapse",
    title: "VERONA TIMELAPSE",
    year: 2024,
    runtimeMin: 3,
    bio: placeholderBio,
    trailerAsset: "/media/trailers/verona-timelapse.mp4",
    thumbnail: "/media/trailers/verona-timelapse.jpg",
    aspectRatio: 9 / 16,
  },
  {
    slug: "villa",
    title: "VILLA",
    year: 2024,
    runtimeMin: 3,
    bio: placeholderBio,
    trailerAsset: "/media/trailers/villa.mp4",
    thumbnail: "/media/trailers/villa.jpg",
    aspectRatio: 9 / 16,
  },
  {
    slug: "notte-in-dji",
    title: "NOTTE IN DJI",
    year: 2024,
    runtimeMin: 3,
    bio: placeholderBio,
    trailerAsset: "/media/trailers/notte-in-dji.mp4",
    thumbnail: "/media/trailers/notte-in-dji.jpg",
    aspectRatio: 1,
  },
];

const VIMEO = /vimeo\.com\/(?:video\/)?(\d+)(?:\/([a-z0-9]+))?/i;

export const isVimeo = (url: string) => VIMEO.test(url);

export function vimeoPlayerSrc(url: string, params: string) {
  const m = VIMEO.exec(url);
  if (!m) return url;
  const hash = m[2] ? `&h=${m[2]}` : "";
  return `https://player.vimeo.com/video/${m[1]}?${params}${hash}`;
}

export const trailerParams = "background=1&autoplay=1&loop=1&muted=1";
export const fullParams = "autoplay=1&title=0&byline=0&portrait=0";
