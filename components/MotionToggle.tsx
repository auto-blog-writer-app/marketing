"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

/** Stops every looping animation on the page, for anyone who finds it distracting. */
export function MotionToggle({ text }: { text: { pause: string; play: string } }) {
  const [paused, setPaused] = useState(false);
  const Icon = paused ? Play : Pause;

  return (
    <button
      type="button"
      aria-label={paused ? text.play : text.pause}
      title={paused ? text.play : text.pause}
      className="ml-auto grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg text-text-tertiary transition-colors hover:text-foreground motion-reduce:hidden"
      onClick={() => {
        const next = !paused;
        setPaused(next);
        document.documentElement.dataset.motion = next ? "paused" : "running";
      }}
    >
      <Icon aria-hidden="true" strokeWidth={1.75} className="size-4" />
    </button>
  );
}
