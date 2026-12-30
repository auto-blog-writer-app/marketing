import { Heading } from "@/components/Section";
import { copy } from "@/lib/copy";

const flows = [
  { title: copy("architecture.flow.publishTitle"), text: copy("architecture.flow.publishText") },
  { title: copy("architecture.flow.sitemapTitle"), text: copy("architecture.flow.sitemapText") },
];

export function ArchitectureFlows() {
  return (
    <div>
      {flows.map(({ title, text }) => (
        <div key={title} data-reveal="" className="grid gap-4 border-t border-border py-10 lg:grid-cols-2 lg:gap-16 lg:py-14">
          <Heading level={2} className="max-w-[14ch] lg:text-[2.5rem]">
            {title}
          </Heading>
          <p className="type-lead">{text}</p>
        </div>
      ))}
    </div>
  );
}
