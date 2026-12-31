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
  version: "011",
  seconds: 56,
  title: "Watch it in action",
  about: "An agent checks a launch plan, updates the tracker, and publishes a page for the team.",
  note: "The model follows a script; every product call is live, and all sample data is fictional.",
  chapters: [
    { at: 0, title: "Can we ship tomorrow?" },
    { at: 8.8, title: "A newer report disagrees" },
    { at: 18, title: "The decision" },
    { at: 23, title: "The tracker" },
    { at: 28.7, title: "A spreadsheet to edit" },
    { at: 34.5, title: "Asking before it publishes" },
    { at: 42.9, title: "The page for the team" },
    { at: 48.2, title: "What Agent Kit is" },
  ],
};

/** 368 is "6:08". */
export const clock = (seconds: number): string =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
