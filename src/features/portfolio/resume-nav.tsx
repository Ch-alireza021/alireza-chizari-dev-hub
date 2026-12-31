"use client";

import { useEffect, useState } from "react";

type Entry = { id: string; title: string; number: string };

export function ResumeNav({ entries, label }: { entries: Entry[]; label: string }) {
  const [active, setActive] = useState(entries[0].id);

  useEffect(() => {
    const sections = entries.map(({ id }) => document.getElementById(id));
    function update() {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const index = bottom ? entries.length - 1 : sections.reduce(
        (current, section, i) => section && section.getBoundingClientRect().top <= 130 ? i : current,
        0,
      );
      setActive(entries[index].id);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [entries]);

  return (
    <nav className="resume-nav" aria-label={label}>
      <p>{label}</p>
      {entries.map(({ id, title, number }) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
          <span>{number}</span>{title}
        </a>
      ))}
    </nav>
  );
}
