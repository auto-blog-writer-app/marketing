"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

const LOOP = 15;

const percent = (seconds: number) => `${((seconds / LOOP) * 100).toFixed(2)}%`;

/** How each kind of element looks before it starts, and how long it takes to arrive. */
const kinds = [
  { mark: "type", from: "opacity:0", takes: 0.01 },
  { mark: "rise", from: "opacity:0;transform:translateY(0.5rem)", takes: 0.45 },
  { mark: "tick", from: "opacity:0;transform:scale(0.5)", takes: 0.25 },
  { mark: "check", from: "opacity:0.62", takes: 0.25 },
];

/** One shared timeline: every element starts at its own time and all leave together. */
function timeline(stage: HTMLElement): string {
  const rules = new Map<string, string>();
  kinds.forEach(({ mark, from, takes }) => {
    stage.querySelectorAll<HTMLElement>(`[data-${mark}]`).forEach((element) => {
      const start = Number(element.style.getPropertyValue("--t"));
      const name = `studio-${mark}-${Math.round(start * 100)}`;
      const leave = from.split(";")[0];
      element.style.setProperty("--k", name);
      rules.set(
        name,
        `@keyframes ${name}{0%,${percent(start)}{${from};animation-timing-function:cubic-bezier(.2,.7,.2,1)}` +
          `${percent(start + takes)},95%{opacity:1;transform:none}97.5%{${leave};transform:none}100%{${from}}}`,
      );
    });
  });
  return Array.from(rules.values()).join("");
}

/**
 * Builds the path of the text cursor from where the letters really are, so it
 * stays right at every width. It only ever moves with transform.
 */
function caretPath(stage: HTMLElement): string {
  const page = stage.querySelector<HTMLElement>("[data-page]");
  if (!page) {
    return "";
  }
  const origin = page.getBoundingClientRect();
  const stops = Array.from(stage.querySelectorAll<HTMLElement>("[data-type], [data-caret]")).map((mark) => {
    const box = mark.getBoundingClientRect();
    const time = Number(mark.style.getPropertyValue("--t") || mark.dataset.caret);
    const x = box.right - origin.left + 2;
    const y = box.top - origin.top + box.height * 0.12;
    return `${percent(time)}{transform:translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scaleY(${(box.height * 0.76).toFixed(1)})}`;
  });
  return `@keyframes caret-path{${stops.join("")}}`;
}

/** Starts the writing loop once script is here. Until then the finished post is shown. */
export function StudioStage({ children, className }: { children: ReactNode; className?: string }) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = stage.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const rules = document.head.appendChild(document.createElement("style"));
    const steps = timeline(element);
    const measure = () => {
      rules.textContent = steps + caretPath(element);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    document.fonts.ready.then(measure);
    element.setAttribute("data-play", "");
    return () => {
      observer.disconnect();
      rules.remove();
    };
  }, []);

  return (
    <div ref={stage} className={`studio ${className ?? ""}`}>
      {children}
    </div>
  );
}

/** A title that types itself. Assistive technology gets it as one plain string. */
export function TypedTitle({ text, step, className }: { text: string; step: number; className?: string }) {
  return (
    <h2 aria-label={text} className={className}>
      <span aria-hidden="true">
        {Array.from(text).map((letter, index) => (
          <span key={index} data-type="" style={{ "--t": (index * step).toFixed(2) } as CSSProperties}>
            {letter}
          </span>
        ))}
      </span>
    </h2>
  );
}
