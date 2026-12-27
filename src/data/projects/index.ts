import { maioffice } from "./maioffice";
import { laju } from "./laju";
import { vendora } from "./vendora";
import { mlaku } from "./mlaku";
import { martialArt } from "./martial-art";
import { faza } from "./faza";
import { euphoric } from "./euphoric";
import { bbpvp } from "./bbpvp";
import type { CaseStudyItem } from "./types";

export type { CaseStudyItem, Section, Img, Persona } from "./types";

/** Newest first. The teaching program stays at the bottom whatever its date. */
export const CASE_STUDIES_DATA: CaseStudyItem[] = [
  faza,
  euphoric,
  maioffice,
  laju,
  martialArt,
  vendora,
  mlaku,
  bbpvp,
];

/** Smaller pieces from the old portfolio that have no case study of their own. */
export const OTHER_PROJECTS = [
  {
    title: "Hilang-Indocamp",
    kind: "Music & hobby · 3D model & motion graphic",
    image: "/assets/projects/hilangi-indocamp.png",
    link: "https://www.instagram.com/reel/DQYCxWpAO9q/",
  },
  {
    title: "Man In the Clift",
    kind: "Art & hobby · Krita",
    image: "/assets/projects/man-in-clift.jpg",
    link: "https://www.instagram.com/p/C_IAN3kyg8E/",
  },
  {
    title: "Design Verse: UI/UX Module",
    kind: "Books · still being written",
    image: "/assets/projects/design-verse.png",
  },
  {
    title: "HandCook",
    kind: "Food recipes website · landing page",
    image: "/assets/projects/handcook.png",
    link: "https://dribbble.com/shots/25558220-landing-page-of-HandCook-recipe-sharing-website",
  },
];
