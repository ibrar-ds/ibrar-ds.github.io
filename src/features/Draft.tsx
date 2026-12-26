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
      className="grid gap-4 mt-5"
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
        <input className="border block w-full" name="subject" required />
      </label>
      <label>
        Message
        <textarea className="border block w-full" name="message" required />
      </label>
      <button className="btn">Open email app</button>
      <span>{email}</span>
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
