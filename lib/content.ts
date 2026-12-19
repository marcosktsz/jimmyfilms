export type Lang = "it" | "en";

export const content = {
  it: {
    kicker: "INDEPENDENT FILM STUDIO / JIMMY",
    sections: ["SHOWREEL", "FILMS", "COMMERCIAL", "CONTACTS"],
    films: { title: "Films", watch: "Guarda il film", trailer: "TRAILER" },
    commercial: { title: "Commercial", text: "Lavori selezionati su commissione." },
    contact: {
      title: "Realizziamo qualcosa insieme.",
      text: "Per film, progetti commerciali e collaborazioni.",
    },
  },
  en: {
    kicker: "INDEPENDENT FILM STUDIO / JIMMY",
    sections: ["SHOWREEL", "FILMS", "COMMERCIAL", "CONTACTS"],
    films: { title: "Films", watch: "Watch film", trailer: "TRAILER" },
    commercial: { title: "Commercial", text: "Selected commissioned work." },
    contact: {
      title: "Let's make something together.",
      text: "For films, commercial projects and collaborations.",
    },
  },
} as const;

export const email = "jimmyfilms.3@gmail.com";
export const socials = {
  instagram: "https://www.instagram.com/_jimmyfilm_/",
  youtube: "https://www.youtube.com/channel/UC1pmIugeWac3hP327DR-34w",
};

export const reels = {
  commercial: {
    titles: ["GIADA SERIO", "18/9 — CONFEZIONI ARTIGIANE", "VERONA × BRIAN"],
    items: [
      { video: "/media/commercial-1.mp4", poster: "/media/commercial-1.jpg" },
      { video: "/media/commercial-2.mp4", poster: "/media/commercial-2.jpg" },
    ],
  },
};
