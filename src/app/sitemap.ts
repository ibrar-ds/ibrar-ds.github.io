import { site } from "@/content/profile";
import { projects } from "@/content/projects";
export const dynamic = "force-static";
export default function sitemap() {
  return [
    { url: site },
    ...projects.map((p) => ({ url: site + "projects/" + p.slug + "/" })),
  ];
}
