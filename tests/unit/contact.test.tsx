import { render, fireEvent, cleanup } from "@testing-library/react";
import { expect, test, afterEach } from "vitest";
import Contact from "@/features/Contact";
import { draft } from "@/features/Draft";
afterEach(cleanup);
test("profile only", () => {
  const view = render(<Contact />);
  expect(view.container.querySelector("form,[download]")).toBeNull();
  expect(view.getByRole("link").getAttribute("href")).toBe(
    "https://github.com/ibrar-ds",
  );
});
test("draft escapes text and allows manual copy", async () => {
  expect(draft("user", "A&B", "?#")).toBe(
    "mailto:user?subject=A%26B&body=%3F%23",
  );
  const view = render(<Contact email="example" />);
  expect(view.container.querySelector("form")?.checkValidity()).toBe(false);
  fireEvent.click(view.getByText("Copy address"));
  expect(await view.findByText(/manually/)).toBeTruthy();
});
