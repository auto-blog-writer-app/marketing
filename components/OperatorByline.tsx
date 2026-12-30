import { copy, copyTemplate } from "@/lib/copy";
import { OPERATOR_URL } from "@/lib/links";

export function OperatorByline() {
  const [before, after] = (copyTemplate("operator.identity.byline") ?? "").split("{operator}");

  return (
    <>
      {before}
      <a href={OPERATOR_URL} className="font-medium text-foreground underline underline-offset-4">
        {copy("operator.identity.name")}
      </a>
      {after}
    </>
  );
}
