import { vi } from "vitest";
vi.mock("motion/react", () => ({ useInView: () => false }));
import { test, expect } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import { classify, percent } from "@/lib/model";
import Playground from "@/features/Playground";
const data = [
  [0.9, 1],
  [0.7, 0],
  [0.5, 1],
  [0.2, 0],
] as const;
test("inclusive cutoff and empty denominators", () => {
  expect(classify(data, 0.5)).toEqual({
    tp: 2,
    fp: 1,
    tn: 1,
    fn: 0,
    precision: 2 / 3,
    recall: 1,
  });
  expect(percent(classify(data, 1).precision)).toBe("N/A");
  expect(classify(data, 0).fp).toBe(2);
  expect(classify([], 0).recall).toBeNull();
});
test("threshold and reset", () => {
  const { getByRole, getByText } = render(<Playground />);
  const input = getByRole("slider", { name: /Threshold/ });
  fireEvent.change(input, { target: { value: "1" } });
  expect(getByText(/Precision N\/A/)).toBeTruthy();
  fireEvent.click(getByRole("button", { name: "Reset" }));
  expect((input as HTMLInputElement).value).toBe("0.5");
});
