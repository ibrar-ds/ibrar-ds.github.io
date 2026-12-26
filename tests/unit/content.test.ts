import { expect, test } from "vitest";
import { publish, asset, credential, web } from "../../src/lib/validate";
const item = {
  slug: "test-one",
  repo: "https://example.org",
  title: "Example",
  summary: "Test",
  sections: {},
};
test("publication", () => {
  expect(publish([])).toEqual([]);
  expect(publish([item, { ...item, draft: true }])).toEqual([item]);
  expect(() => publish([item, item])).toThrow();
  expect(() => publish([{ ...item, slug: "../Bad" }])).toThrow();
  expect(() => credential({ title: "A", issuer: "B", year: 3000 })).toThrow();
});
test("links and files", () => {
  for (const s of ["javascript:void(0)", "http://example.org", "/local"])
    expect(() => web(s)).toThrow();
  expect(() => asset("/missing.png", () => false)).toThrow();
  expect(() => asset("/../file.png", () => true)).toThrow();
  expect(asset("/icons/a.svg", () => true)).toBe("/icons/a.svg");
});
