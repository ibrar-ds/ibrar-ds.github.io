import { web, label } from "../lib/validate";
export const site = web("https://ibrar-ds.github.io/");
export const profile = {
  name: label("Ibrar Ahmad"),
  role: label("Data Scientist"),
  github: web("https://github.com/ibrar-ds"),
};
export type Profile = typeof profile;
