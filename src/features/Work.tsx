import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { ArrowUpRight } from "lucide-react";
import snapshot from "@/content/github.json";
export default function Work() {
  return (
    <section className="block">
      <h2>Selected GitHub work</h2>
      {projects.map((p) => (
        <a
          className="flex! flex-wrap justify-between py-4 border-b border-[var(--line)]"
          key={p.slug}
          href={p.repo}
        >
          <strong>{p.title}</strong>
          <span>
            {p.slug === "retainiq" ? "Retail analytics" : "Campus routing"} ·{" "}
            {snapshot.find((s) => s.url === p.repo)?.language ?? "Source code"}
          </span>
          <ArrowUpRight size={18} />
        </a>
      ))}
      <a className="mt-6" href={profile.github}>
        More on GitHub <ArrowUpRight size={18} />
      </a>
    </section>
  );
}
