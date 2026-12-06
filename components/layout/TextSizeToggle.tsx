"use client";

import { useEffect, useState } from "react";

/** A / A+ toggle. Saves the choice in localStorage. */
export function TextSizeToggle({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  const [large, setLarge] = useState(false);

  useEffect(() => {
    const sync = () => setLarge(document.documentElement.dataset.text === "large");
    sync();
    window.addEventListener("bmvk-text", sync);
    return () => window.removeEventListener("bmvk-text", sync);
  }, []);

  const set = (v: boolean) => {
    setLarge(v);
    if (v) document.documentElement.dataset.text = "large";
    else delete document.documentElement.dataset.text;
    try {
      localStorage.setItem("bmvk-text", v ? "large" : "normal");
    } catch {}
    window.dispatchEvent(new Event("bmvk-text"));
  };

  if (dark) {
    const d = " px-2.5 py-0.5 font-[family-name:var(--font-heading)] font-semibold transition";
    return (
      <div role="group" aria-label="Text size" className={`inline-flex items-center gap-1 ${className}`}>
        <span className="text-white/75" aria-hidden="true">Text size</span>
        <button type="button" aria-pressed={!large} onClick={() => set(false)} className={`${d} text-xs ${!large ? "bg-white text-teal-deep" : "text-white hover:bg-white/15"}`}>
          A<span className="sr-only"> normal text</span>
        </button>
        <button type="button" aria-pressed={large} onClick={() => set(true)} className={`${d} text-sm ${large ? "bg-white text-teal-deep" : "text-white hover:bg-white/15"}`}>
          A+<span className="sr-only"> larger text</span>
        </button>
      </div>
    );
  }

  const btn = "inline-flex h-9 min-w-9 items-center justify-center px-2 font-[family-name:var(--font-heading)] font-semibold transition";
  return (
    <div role="group" aria-label="Text size" className={`inline-flex items-center gap-0.5 bg-sky-soft p-1 ${className}`}>
      <button type="button" aria-pressed={!large} onClick={() => set(false)} className={`${btn} text-sm ${!large ? "bg-white text-teal-deep shadow-sm" : "text-teal"}`}>
        A<span className="sr-only"> normal text</span>
      </button>
      <button type="button" aria-pressed={large} onClick={() => set(true)} className={`${btn} text-base ${large ? "bg-white text-teal-deep shadow-sm" : "text-teal"}`}>
        A+<span className="sr-only"> larger text</span>
      </button>
    </div>
  );
}

/** Inline script for <head>: applies the saved size before paint, so the page does not jump. */
export const textSizeScript = `try{if(localStorage.getItem('bmvk-text')==='large')document.documentElement.dataset.text='large'}catch(e){}`;
