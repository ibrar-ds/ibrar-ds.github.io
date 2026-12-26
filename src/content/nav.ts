import { background } from "./background";
export const links = [
  "Home",
  "Projects",
  "Playground",
  "About",
  "Skills",
  ...(background.positions.length ? ["Experience"] : []),
  "Resume",
  "Contact",
];
