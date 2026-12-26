import { JSDOM } from "jsdom";
const load = (html) => new JSDOM(html).window.document;
import { readFileSync, existsSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
const root = "https://ibrar-ds.github.io";
const read = (p) => readFileSync("out" + p, "utf8");
const sitemap = read("/sitemap.xml");
assert(read("/robots.txt").includes(root + "/sitemap.xml"));
const png = readFileSync("out/share.png");
assert.equal(png.readUInt32BE(16), 1200);
assert.equal(png.readUInt32BE(20), 630);
const titles = new Set();
for (const route of [
  "/",
  "/404.html",
  ...readdirSync("out/projects").map((s) => "/projects/" + s + "/"),
]) {
  const page = read(route.endsWith("/") ? route + "index.html" : route);
  const doc = load(page);
  const $ = (s) => doc.querySelectorAll(s);
  assert(!page.includes("localhost"));
  if (route === "/404.html") assert($('a[href="/"]').length);
  else {
    assert.equal(
      $("link[rel=canonical]")[0].getAttribute("href"),
      root + route,
    );
    assert($("meta[name=description]")[0].getAttribute("content"));
    assert.equal(
      $('meta[property="og:image"]')[0].getAttribute("content"),
      root + "/share.png",
    );
    assert(sitemap.includes("<loc>" + root + route + "</loc>"));
    assert(doc.title && !titles.has(doc.title));
    titles.add(doc.title);
  }
  if (route === "/") {
    for (const format of ["avif", "webp"]) {
      const variants = $('picture source[type="image/' + format + '"]')[0]
        .getAttribute("srcset")
        .split(",");
      assert.equal(variants.length, 3);
      for (const variation of variants) {
        const [file] = variation.trim().split(" ");
        assert(readFileSync("out" + file).length < 100000, file);
      }
    }
  }
  for (const el of $("[href],[src]")) {
    const target = el.getAttribute("href") ?? el.getAttribute("src");
    const url = new URL(target, root + route);
    assert.equal(url.protocol, "https:");
    if (url.origin !== root) continue;
    const dest =
      decodeURIComponent(url.pathname) +
      (url.pathname.endsWith("/") ? "index.html" : "");
    assert(existsSync("out" + dest), dest);
    if (url.hash) assert(load(read(dest)).querySelector(url.hash), target);
  }
  console.log("Verified", route);
}
