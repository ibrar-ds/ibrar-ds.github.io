import { test, expect } from "vitest";
import { render } from "@testing-library/react";
import { Qualifications } from "@/components/Skills";
test("absent and repeated qualifications", () => {
  const c = { title: "Long name ".repeat(20), issuer: "Example" };
  const view = render(<Qualifications items={[]} title="Training" />);
  expect(view.container.innerHTML).toBe("");
  view.rerender(
    <Qualifications items={[c, { ...c, issuer: "Other" }]} title="Training" />,
  );
  expect(view.container.querySelectorAll("li")).toHaveLength(2);
});
