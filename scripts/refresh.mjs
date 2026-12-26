import { writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
export async function refresh(request, save) {
  const rows = [];
  for (const name of ["RetainIQ", "SmartCampusAgent"]) {
    const path = "ibrar-ds/" + name;
    const res = await request("https://api.github.com/repos/" + path);
    if (!res.ok) throw Error("Repository unavailable");
    const repo = await res.json();
    if (
      repo.private !== false ||
      repo.full_name !== path ||
      repo.language !== "Python"
    )
      throw Error("Review repository changes");
    rows.push({ url: "https://github.com/" + path, language: repo.language });
  }
  await save(rows);
}
if (import.meta.url === pathToFileURL(process.argv[1]).href)
  await refresh(fetch, (rows) =>
    writeFile("src/content/github.json", JSON.stringify(rows, null, 2) + "\n"),
  );
