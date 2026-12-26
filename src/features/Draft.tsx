"use client";
import { useState } from "react";
export function draft(email: string, subject: string, message: string) {
  return (
    "mailto:" +
    email +
    "?subject=" +
    encodeURIComponent(subject.replace(/[\r\n]/g, " ")) +
    "&body=" +
    encodeURIComponent(message)
  );
}
export default function Draft({ email }: { email: string }) {
  const [status, set] = useState("");
  return (
    <form
      className="grid gap-4 min-w-0"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        window.location.href = draft(
          email,
          String(data.get("subject")),
          String(data.get("message")),
        );
      }}
    >
      <label>
        Subject
        <input
          className="border border-[var(--muted)] block w-full rounded-lg bg-[var(--card)] p-3"
          name="subject"
          required
        />
      </label>
      <label>
        Message
        <textarea
          className="border border-[var(--muted)] block w-full rounded-lg bg-[var(--card)] p-3"
          name="message"
          required
        />
      </label>
      <p>Review the draft and send it from your email app.</p>
      <button className="btn primary">Open email app</button>
      <span className="wrap-anywhere">{email}</span>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email);
            set("Address copied");
          } catch {
            set("Select the address above and copy it manually.");
          }
        }}
      >
        Copy address
      </button>
      <p role="status">{status}</p>
    </form>
  );
}
