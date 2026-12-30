import "server-only";

import { baseCopy, type BaseCopyId } from "./marketing-copy";
import {
  NEXT_RELEASE_ENABLED,
  nextReleaseCopy,
  nextReleaseReplacements,
  type NextReleaseCopyId,
} from "./next-release";
import { visualCopy, type VisualCopyId } from "./visual-copy";

type CopyValues = Record<string, string | number>;

function fill(id: string, template: string, values: CopyValues): string {
  return template.replace(/\{(\w+)\}/g, (_, name: string) => {
    if (!(name in values)) {
      throw new Error(`Copy slot ${id} needs a value for {${name}}`);
    }
    return String(values[name]);
  });
}

/** The active text before placeholders are filled. Null only for owner-only slots. */
export function copyTemplate(id: BaseCopyId): string | null {
  const replacement = NEXT_RELEASE_ENABLED ? nextReleaseReplacements[id] : undefined;
  return replacement ? nextReleaseCopy[replacement] : baseCopy[id];
}

function isVisual(id: BaseCopyId | VisualCopyId): id is VisualCopyId {
  return id in visualCopy;
}

export function copy(id: BaseCopyId | VisualCopyId, values: CopyValues = {}): string {
  const template = isVisual(id) ? visualCopy[id] : copyTemplate(id);
  if (template === null) {
    throw new Error(`Copy slot ${id} has no value`);
  }
  return fill(id, template, values);
}

/** Text that exists only after the release. Null while the switch is off. */
export function releaseCopy(id: NextReleaseCopyId): string | null {
  return NEXT_RELEASE_ENABLED ? nextReleaseCopy[id] : null;
}

/** The share image quotes the active hero headline, so its alt text follows the switch. */
export function shareImageAlt(): string {
  return baseCopy["meta.default.imageAlt"].replace(
    baseCopy["home.hero.h1"],
    copy("home.hero.h1"),
  );
}
