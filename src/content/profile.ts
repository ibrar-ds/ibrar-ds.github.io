import { web, label } from "../lib/validate";
export const site = web("https://ibrar-ds.github.io/");
export const profile = {
  name: label("Ibrar Ahmad"),
  role: label("Data Scientist"),
  linkedin: web("https://www.linkedin.com/in/ibrar-ahmad-167488336/"),
  github: web("https://github.com/ibrar-ds"),
};
export type Profile = typeof profile;
