/** The film on the first page. A new film needs its files in public/ and changes here, and nowhere else. */
export interface Chapter {
  /** Seconds from the start. The first one is 0, and each is later than the one before. */
  at: number;
  title: string;
}
interface Film {
  src: string;
  poster: string;
  captions: string;
  /** Change it with the files, so that nobody sees an old copy from their browser. */
  version: string;
  seconds: number;
  title: string;
  about: string;
  /** What is real in it, and what is not. */
  note: string;
  chapters: readonly Chapter[];
}

export const film: Film = {
  src: "/film.mp4",
  poster: "/film.jpg",
  captions: "/launch.vtt",
  version: "020",
  seconds: 182.5,
  title: "One company, five agents",
  about:
    "Every team has its own agent, and none of them has met the others. Watch a company bring their work together on its own servers.",
  note: "The company and its people are invented. The product screens are recordings of the real products, and the setup is shortened. The voice is made with AI.",
  chapters: [
    { at: 0, title: "Every team has its own agent" },
    { at: 23.1, title: "The price changes" },
    { at: 46, title: "Two questions" },
    { at: 64, title: "One kitchen for all" },
    { at: 98.3, title: "The price changes again" },
    { at: 121.9, title: "Who can open what" },
    { at: 142.7, title: "Your own exam for models" },
    { at: 166.5, title: "A new agent starts work" },
  ],
};

/** 368 is "6:08". */
export const clock = (seconds: number): string =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
