import { CodeWindow } from "@/components/CodeWindow";
import { DraftScreen } from "@/components/ProductStudio";
import { SectionViewTracker } from "@/components/SectionViewTracker";
import { copy } from "@/lib/copy";

const INSTALL_COMMAND = "npm install @autoblogwriter/sdk";

/** The install command, and the kind of post it brings to a site. */
export function SDKShowcase() {
  return (
    <div className="grid gap-4">
      <SectionViewTracker section="for_developers" />
      <CodeWindow label={copy("dev.intro.install")}>{INSTALL_COMMAND}</CodeWindow>
      <DraftScreen className="fade-foot hidden h-80 rounded-b-none border-b-0 lg:block" />
    </div>
  );
}
