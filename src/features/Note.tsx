"use client";
import { useRef, useState } from "react";
import { Copy } from "lucide-react";
export default function Note() {
  const field = useRef<HTMLTextAreaElement>(null);
  const [status, set] = useState("");
  return (
    <form
      className="grid gap-4"
      onSubmit={async (e) => {
        e.preventDefault();
        const input = field.current;
        if (!input) return;
        const text = input.value.trim();
        if (!text) {
          set("Write a message first.");
          input.focus();
          return;
        }
        try {
          await navigator.clipboard.writeText(text);
          set("Copied. Open LinkedIn and paste your message there.");
        } catch {
          input.focus();
          input.select();
          set(
            "Select Copy on your device, then paste the message on LinkedIn.",
          );
        }
      }}
    >
      <label htmlFor="note" className="font-bold">
        Draft a LinkedIn message
      </label>
      <p id="note-help" className="text-base">
        Your draft stays in this browser. Copy it and send it yourself on
        LinkedIn.
      </p>
      <textarea
        id="note"
        aria-describedby="note-help"
        rows={4}
        ref={field}
        required
        onChange={() => set("")}
        className="bg-[var(--card)] rounded-lg p-3 border border-[var(--muted)] w-full min-w-0"
      />
      <button className="btn justify-self-start">
        <Copy size={18} />
        Copy message
      </button>
      <span role="status">{status}</span>
    </form>
  );
}
