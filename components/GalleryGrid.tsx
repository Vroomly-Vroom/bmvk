"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { albums, photos, type AlbumId } from "@/content/gallery";
import { Placeholder, type Tone } from "@/components/ui/Placeholder";
import { Modal } from "@/components/ui/Modal";

const albumTone: Record<AlbumId, Tone> = { events: "lotus", sports: "marigold", classrooms: "sky", skills: "teal" };

export function GalleryGrid() {
  const [filter, setFilter] = useState<AlbumId | "all">("all");
  const [open, setOpen] = useState<number | null>(null);
  const list = filter === "all" ? photos : photos.filter((p) => p.album === filter);
  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setOpen((v) => (v === null ? v : (v + 1) % list.length));
      if (e.key === "ArrowLeft") setOpen((v) => (v === null ? v : (v - 1 + list.length) % list.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, list.length]);

  const current = open !== null ? list[open] : null;

  return (
    <>
      <div role="group" aria-label="Filter by album" className="flex flex-wrap gap-2">
        {[{ id: "all" as const, label: "All photos" }, ...albums].map((a) => (
          <button
            key={a.id}
            type="button"
            aria-pressed={filter === a.id}
            onClick={() => setFilter(a.id)}
            className={`px-5 py-2.5 font-[family-name:var(--font-heading)] text-[0.95rem] font-semibold transition ${
              filter === a.id ? "bg-teal text-white shadow-[var(--shadow-soft)]" : "bg-sky-soft text-teal-deep hover:bg-sky"
            }`}
          >
            {a.label}
          </button>
        ))}
      </div>

      <ul className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3" aria-live="polite">
        {list.map((p, i) => (
          <li key={p.id} className="mb-5 break-inside-avoid animate-[fadeIn_0.5s_ease_both]" style={{ animationDelay: `${i * 40}ms` }}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group block w-full overflow-hidden text-left shadow-[var(--shadow-soft)] transition hover:shadow-[var(--shadow-lift)]"
              aria-label={`Open photo: ${p.caption}`}
            >
              <Placeholder
                label={albums.find((a) => a.id === p.album)!.label}
                alt={p.alt}
                src={p.src}
                tone={albumTone[p.album]}
                ratio={["4/3", "3/4", "1/1", "4/3", "16/11"][i % 5]}
                className="transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="block bg-white px-5 py-3 font-semibold text-teal-deep">{p.caption}</span>
            </button>
          </li>
        ))}
      </ul>

      <Modal open={current !== null} onClose={close} label={current ? `Photo: ${current.caption}` : "Photo"} wide>
        {current && (
          <div>
            <Placeholder
              label={albums.find((a) => a.id === current.album)!.label}
              alt={current.alt}
              src={current.src}
              tone={albumTone[current.album]}
              ratio="16/10"
            />
            <div className="flex items-center justify-between gap-4 p-5 sm:p-6">
              <div>
                <p className="font-[family-name:var(--font-heading)] text-lg font-semibold text-teal-deep">{current.caption}</p>
                <p className="text-sm text-muted">
                  Photo {open! + 1} of {list.length}
                </p>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => setOpen((open! - 1 + list.length) % list.length)} className="inline-flex h-11 w-11 items-center justify-center bg-sky-soft text-teal-deep hover:bg-sky" aria-label="Previous photo">
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => setOpen((open! + 1) % list.length)} className="inline-flex h-11 w-11 items-center justify-center bg-sky-soft text-teal-deep hover:bg-sky" aria-label="Next photo">
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
