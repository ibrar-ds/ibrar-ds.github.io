import { render, fireEvent, cleanup } from "@testing-library/react";
import { expect, test, afterEach } from "vitest";
import Contact from "@/features/Contact";
import { draft } from "@/features/Draft";
afterEach(cleanup);
test("profile contact without CV", () => {
  const view = render(<Contact />);
  expect(view.container.querySelector("[download]")).toBeNull();
  expect(view.getByRole("link", { name: /GitHub/ }).getAttribute("href")).toBe(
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
test("manual LinkedIn copying without clipboard access", async () => {
  const view = render(<Contact />);
  const note = view.getByLabelText("Draft a LinkedIn message");
  fireEvent.change(note, { target: { value: "A & B" } });
  fireEvent.click(view.getByText("Copy message"));
  expect(await view.findByText(/Select Copy/)).toBeTruthy();
  expect(document.activeElement).toBe(note);
});
