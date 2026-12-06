"use client";

import { Play } from "lucide-react";
import { useCallback, useState } from "react";
import { site } from "@/content/site";
import { buttonClass } from "./Button";
import { Modal } from "./Modal";
import { Placeholder } from "./Placeholder";

/** "Watch our story" — opens the 4-minute documentary with captions on. */
export function VideoButton({ variant = "marigold" as const, label = "Watch our story" }: { variant?: "marigold" | "primary"; label?: string }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <>
      <button type="button" className={buttonClass(variant)} onClick={() => setOpen(true)}>
        <Play className="h-4 w-4 fill-current" aria-hidden="true" />
        {label}
      </button>
      <Modal open={open} onClose={close} label="BMVK documentary" wide>
        <VideoEmbed />
      </Modal>
    </>
  );
}

export function VideoEmbed() {
  const id = site.documentaryYouTubeId;
  return (
    <div>
      {id ? (
        <div className="aspect-video w-full overflow-hidden bg-black">
          <iframe
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?cc_load_policy=1&rel=0`}
            title="Bala Mano Vikasa Kendra — our story (documentary with captions)"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            loading="lazy"
          />
        </div>
      ) : (
        <Placeholder label="Documentary video" alt="The 4-minute BMVK documentary will play here" tone="teal" ratio="16/9" />
      )}
      <div className="p-6 sm:p-8">
        <h2 className="text-2xl">Our story, in four minutes</h2>
        <p className="mt-2 text-muted">
          A short documentary about life at Bala Mano Vikasa Kendra. Captions are on by default. A full transcript is
          available on request.
        </p>
      </div>
    </div>
  );
}
