import { render, cleanup } from "@testing-library/react";
import { expect, test, afterEach } from "vitest";
import Gallery from "@/features/Gallery";
import { projects } from "@/content/projects";
afterEach(cleanup);
test.each([0, 1, 2])("renders %i projects", (n) => {
  const result = render(<Gallery items={projects.slice(0, n)} />);
  expect(result.queryAllByRole("article")).toHaveLength(n);
});
