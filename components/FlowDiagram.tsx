import { copy } from "@/lib/copy";

const stops = [copy("visual.flow.published"), copy("visual.flow.webhook"), copy("visual.flow.refreshed")];

/** The refresh path described in the text beside it, as an event list. */
export function FlowDiagram() {
  return (
    <ol className="window">
      {stops.map((label, index) => (
        <li key={label} className="flex min-h-20 items-center gap-5 border-b border-border px-6 last:border-b-0">
          <span aria-hidden="true" className="type-code text-primary">
            0{index + 1}
          </span>
          <span className="type-h3">{label}</span>
        </li>
      ))}
    </ol>
  );
}
