import { test, expect, vi } from "vitest";
import { refresh } from "../../scripts/refresh.mjs";
test("snapshot only changes after full validation", async () => {
  const save = vi.fn();
  for (const request of [
    () => {
      throw Error("offline");
    },
    () => ({ ok: false, status: 429 }),
    ...[
      null,
      {},
      { private: true },
      { private: false, full_name: "other", language: "Python" },
    ].map((r) => () => ({ ok: true, json: () => r })),
  ]) {
    await expect(refresh(request, save)).rejects.toThrow();
  }
  expect(save).not.toHaveBeenCalled();
  await refresh(
    (url) => ({
      ok: true,
      json: () => ({
        private: false,
        full_name: url.split("/repos/")[1],
        language: "Python",
      }),
    }),
    save,
  );
  expect(save.mock.calls[0][0]).toHaveLength(2);
});
