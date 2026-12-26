import { test, expect } from "vitest";
import { render } from "@testing-library/react";
import { review } from "@/content/background";
import { Experience } from "@/components/Skills";
test("show only reviewed roles and reject malformed contact data", () => {
  const data = { schoolAndCollege: [], certifications: [], positions: [] };
  expect(() => review({ ...data, email: "invalid?bcc=example" })).toThrow();
  const view = render(<Experience items={[]} />);
  expect(view.container.innerHTML).toBe("");
  const item = {
    role: "Analyst",
    organization: "Example",
    period: "2023",
    summary: "Example work",
  };
  expect(() =>
    review({ ...data, positions: [{ ...item, period: " " }] }),
  ).toThrow();
  view.rerender(<Experience items={[item]} />);
  expect(view.getByText(item.role)).toBeTruthy();
});
