import type { Project } from "@/lib/validate";
import { ArrowUpRight } from "lucide-react";
export default function Gallery({ items }: { items: Project[] }) {
  if (!items.length) return null;
  return (
    <section className="block" id="projects">
      <span className="eyebrow">Selected work</span>
      <h2>Projects</h2>
      {items.map((p) => (
        <article key={p.slug} className="project grid12">
          <div>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            {p.metrics && (
              <p className="mt-3">
                Logistic regression ranked buyers by inactivity risk. The model
                caught more than four in five inactive buyers on a historical
                holdout.
              </p>
            )}
            <a href={"/projects/" + p.slug + "/"}>
              Read case study <ArrowUpRight size={18} />
            </a>
          </div>
          {p.metrics && (
            <figure>
              <figcaption>September 2011 holdout · Cutoff 0.50</figcaption>
              {p.metrics.map((m) => (
                <div key={m.label}>
                  <div className="flex justify-between">
                    <span>{m.label}</span>
                    <strong>{m.value}</strong>
                  </div>
                  <div className="track">
                    <div style={{ width: m.value }} />
                  </div>
                </div>
              ))}
            </figure>
          )}
        </article>
      ))}
    </section>
  );
}
