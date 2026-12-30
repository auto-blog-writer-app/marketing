import { Heading } from "@/components/Section";
import { copy } from "@/lib/copy";

export const exampleIds = ["plumbing", "planning", "dental", "legal"] as const;
export type ExampleId = (typeof exampleIds)[number];

/** The opening of an example post. */
export function PostExample({ id }: { id: ExampleId }) {
  return (
    <article className="border-t border-border pt-6">
      <span className="window-tag inline-block">{copy("shared.action.sample")}</span>
      <Heading level={3} className="mt-4 lg:text-[1.625rem] lg:leading-[1.18]">
        {copy(`examples.${id}.question`)}
      </Heading>
      <p className="type-body mt-3 text-text-secondary">{copy(`examples.${id}.excerpt`)}</p>
    </article>
  );
}
