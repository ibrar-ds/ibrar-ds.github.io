"use client";
import Link from "next/link";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { links } from "@/content/nav";
function toggle() {
  const root = document.documentElement;
  const theme =
    getComputedStyle(root).colorScheme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {}
}
export default function Header() {
  const [open, set] = useState(false),
    [active, select] = useState("");
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = links.map((l) => document.getElementById(l.toLowerCase()));
    function update() {
      const visible = sections.filter(
        (s) => s && s.getBoundingClientRect().top < innerHeight * 0.4,
      );
      select(visible.at(-1)?.id ?? "");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          set(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false);
      }}
    >
      <div className="wrap flex gap-4 items-center">
        <Link
          tabIndex={0}
          className="brand mr-auto"
          href="/#home"
          aria-label="IA · Ibrar Ahmad home"
          onClick={() => set(false)}
        >
          IA
          <span />
        </Link>
        <button
          className="menu icon"
          ref={trigger}
          aria-controls="navigation"
          aria-label="Menu"
          aria-expanded={open}
          onClick={(event) => {
            event.currentTarget.focus();
            set(!open);
          }}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" className={open ? "open" : ""}>
          {links.map((l) => (
            <a
              tabIndex={0}
              key={l}
              aria-current={active === l.toLowerCase() ? "location" : undefined}
              href={"/#" + l.toLowerCase()}
              onClick={() => set(false)}
            >
              {l}
            </a>
          ))}
        </nav>
        <button className="icon" aria-label="Switch theme" onClick={toggle}>
          <Moon className="moon" size={19} />
          <Sun className="sun" size={19} />
        </button>
      </div>
    </header>
  );
}
