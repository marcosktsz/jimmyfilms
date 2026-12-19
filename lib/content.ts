export type Lang = "it" | "en";

export const content = {
  it: {
    kicker: "INDEPENDENT FILM STUDIO / JIMMY",
    sections: ["SHOWREEL", "FILMS", "COMMERCIAL", "CONTACTS"],
    nav: ["FILMS", "COMMERCIAL", "CONTACTS"],
    films: { title: "Films", text: "Film selezionati in movimento." },
    commercial: { title: "Commercial", text: "Lavori selezionati su commissione." },
    contact: {
      title: "Realizziamo qualcosa insieme.",
      text: "Per film, progetti commerciali e collaborazioni.",
    },
    scroll: "SCORRI PER ESPLORARE",
  },
  en: {
    kicker: "INDEPENDENT FILM STUDIO / JIMMY",
    sections: ["SHOWREEL", "FILMS", "COMMERCIAL", "CONTACTS"],
    nav: ["FILMS", "COMMERCIAL", "CONTACTS"],
    films: { title: "Films", text: "Selected films in motion." },
    commercial: { title: "Commercial", text: "Selected commissioned work." },
    contact: {
      title: "Let's make something together.",
      text: "For films, commercial projects and collaborations.",
    },
    scroll: "SCROLL TO EXPLORE",
  },
} as const;

export const email = "jimmyfilms.3@gmail.com";
export const socials = {
  instagram: "https://www.instagram.com/_jimmyfilm_/",
  youtube: "https://www.youtube.com/channel/UC1pmIugeWac3hP327DR-34w",
};

export const reels = {
  films: {
    titles: ["CALO", "COME QUANDO ERAVAMO BAMBINI", "FAREWELL", "MONTAGNA"],
    items: [
      { video: "/media/films-1.mp4", poster: "/media/films-1.jpg" },
      { video: "/media/films-2.mp4", poster: "/media/films-2.jpg" },
    ],
  },
  commercial: {
    titles: ["GIADA SERIO", "18/9 — CONFEZIONI ARTIGIANE", "VERONA × BRIAN"],
    items: [
      { video: "/media/commercial-1.mp4", poster: "/media/commercial-1.jpg" },
      { video: "/media/commercial-2.mp4", poster: "/media/commercial-2.jpg" },
    ],
  },
};
