export function label(s: string) {
  if (!s.trim()) throw Error("Empty label");
  return s;
}
export function web(s: string) {
  const u = new URL(s);
  if (u.protocol !== "https:" || u.username || u.password)
    throw Error("Unsafe URL");
  return s;
}
export function asset(s: string, exists: (s: string) => boolean) {
  if (
    !/^\/[\w/-]+\.[a-z0-9]+$/.test(s) ||
    s.includes("//") ||
    !exists("public" + s)
  )
    throw Error("Missing or unsafe asset");
  return s;
}
export type Credential = {
  title: string;
  issuer: string;
  year?: number;
  proof?: string;
};
export function credential(c: Credential) {
  label(c.title);
  label(c.issuer);
  if (
    c.year !== undefined &&
    (!Number.isInteger(c.year) ||
      c.year < 1900 ||
      c.year > new Date().getFullYear())
  )
    throw Error("Year");
  if (c.proof !== undefined) web(c.proof);
  return c;
}
export type Metric = { label: string; value: string };
export type Project = {
  slug: string;
  title: string;
  repo: string;
  summary: string;
  draft?: boolean;
  metrics?: Metric[];
  sections: Record<string, string>;
};
export function publish(rows: Project[]) {
  const seen = new Set<string>();
  return rows
    .filter((r) => !r.draft)
    .map((r) => {
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(r.slug) || seen.has(r.slug))
        throw Error("Invalid or duplicate slug");
      seen.add(r.slug);
      web(r.repo);
      label(r.title);
      label(r.summary);
      for (const [key, value] of Object.entries(r.sections)) {
        label(key);
        label(value);
      }
      r.metrics?.forEach((m) => {
        label(m.label);
        label(m.value);
      });
      return r;
    });
}
