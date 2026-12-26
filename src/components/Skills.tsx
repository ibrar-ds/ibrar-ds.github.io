import { ChartSpline, Database, Network } from "lucide-react";
import { credential, type Credential } from "@/lib/validate";
const groups = [
  {
    Icon: ChartSpline,
    title: "Machine learning",
    skills: "Python, logistic regression, XGBoost and temporal validation",
    slug: "retainiq",
  },
  {
    Icon: Database,
    title: "Analytics",
    skills: "SQL, SQLite, Streamlit and Plotly",
    slug: "retainiq",
  },
  {
    Icon: Network,
    title: "Graph search",
    skills: "A* pathfinding, NetworkX and Matplotlib",
    slug: "smart-campus-agent",
  },
];
export function Qualifications({
  items,
  title,
}: {
  items: Credential[];
  title: string;
}) {
  if (!items.length) return null;
  return (
    <details className="mt-6">
      <summary>{title}</summary>
      <ul>
        {items.map(credential).map((c, i) => (
          <li className="wrap-anywhere" key={i}>
            {c.title} · {c.issuer} {c.year}{" "}
            {c.proof && <a href={c.proof}>Verify {c.title}</a>}
          </li>
        ))}
      </ul>
    </details>
  );
}
export default function Skills() {
  return (
    <section className="block" id="skills">
      <h2>Technical skills</h2>
      <div className="grid gap-8 md:grid-cols-3">
        {groups.map(({ Icon, title, skills, slug }) => (
          <div key={title}>
            <Icon className="mb-4" color="var(--accent)" />
            <h3 className="text-2xl">
              <a href={"/projects/" + slug + "/"}>{title}</a>
            </h3>
            <p>{skills}</p>
          </div>
        ))}
      </div>
      <Qualifications title="School and college" items={[]} />
      <Qualifications title="Certifications" items={[]} />
    </section>
  );
}
