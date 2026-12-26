import { CampusDemo, RetailDemo } from "@/features/Demos";
import { meta } from "@/lib/seo";
import "../../work.css";
import Link from "next/link";
import { projects } from "@/content/projects";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function study({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export default async function Case(props: Props) {
  const p = await study(props);
  return (
    <article className="wrap study">
      <Link href="/#projects">
        <ArrowLeft size={18} />
        All projects
      </Link>
      <h1>{p.title}</h1>
      <p className="role">{p.summary}</p>
      {p.metrics && (
        <dl className="flex gap-8">
          {p.metrics.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {p.slug === "retainiq" && <RetailDemo />}
      {p.slug === "smart-campus-agent" && <CampusDemo />}
      {Object.entries(p.sections).map(([k, v]) => (
        <section key={k}>
          <h2>{k}</h2>
          <p>{v}</p>
        </section>
      ))}
      <a className="btn primary" href={p.repo}>
        View source <ArrowUpRight size={18} />
      </a>
    </article>
  );
}
export async function generateMetadata(props: Props) {
  const p = await study(props);
  return meta(
    p.title + " | Ibrar Ahmad",
    p.summary,
    "projects/" + p.slug + "/",
  );
}
