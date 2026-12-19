import type { Lang } from "./content";

export type Localized = Record<Lang, string>;

export type Film = {
  slug: string;
  title: string;
  year: number;
  runtimeMin: number;
  bio: Localized;
  vimeoUrl: string;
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
    slug: "calo",
    title: "CALO",
    year: 2024,
    runtimeMin: 14,
    bio: placeholderBio,
    vimeoUrl: "https://vimeo.com/838833197",
    trailerAsset: "https://vimeo.com/838833197",
    thumbnail:
      "https://i.vimeocdn.com/video/1687963934-ab01402f72f35d35a172945a4f9790cb4422bf4f827dbf559102eec623ad1c93-d_1280?region=us",
    aspectRatio: 2.37,
  },
  {
    slug: "come-quando-eravamo-bambini",
    title: "COME QUANDO ERAVAMO BAMBINI",
    year: 2023,
    runtimeMin: 18,
    bio: placeholderBio,
    vimeoUrl: "https://vimeo.com/305804202",
    trailerAsset: "https://vimeo.com/305804202",
    thumbnail:
      "https://i.vimeocdn.com/video/745401042-eed1eb13ea9e65f98e145ffa62f2aed039d3b5a3712748287f295f8c21142876-d_1280?region=us",
    aspectRatio: 16 / 9,
  },
  {
    slug: "farewell",
    title: "FAREWELL",
    year: 2023,
    runtimeMin: 16,
    bio: placeholderBio,
    vimeoUrl: "https://vimeo.com/191282143",
    trailerAsset: "https://vimeo.com/191282143",
    thumbnail:
      "https://i.vimeocdn.com/video/602245838-736fe127f75f39c5e9aff9f812cc6e6f3deead810841983519238a4c6c47ca1e-d_1280?region=us",
    aspectRatio: 16 / 9,
  },
  {
    slug: "montagna",
    title: "MONTAGNA",
    year: 2022,
    runtimeMin: 12,
    bio: placeholderBio,
    vimeoUrl: "https://vimeo.com/86804198",
    trailerAsset: "https://vimeo.com/86804198",
    thumbnail:
      "https://i.vimeocdn.com/video/488747804-cb0545d5795bc5bb11b910f6c7066bb2043445451fae4d162f7fdfc914bf0071-d_1280?region=us",
    aspectRatio: 2.4,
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
