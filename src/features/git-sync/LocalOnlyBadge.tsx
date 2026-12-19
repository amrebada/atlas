// Atlas - "local only" marker for git repos with no remote configured.
//
// `hasRemote` is null when unknown (not a git repo, or git status not read
// yet), so only an explicit `false` counts as local only - no badge flashes
// on rows the git refresh hasn't reached.

import type { Project } from "../../types";

export const LOCAL_ONLY_HINT =
  "No git remote configured - this repo exists only on this machine. " +
  "Add one with `git remote add origin <url>` to push or sync.";

export function isLocalOnly(project: Pick<Project, "hasRemote"> | null | undefined): boolean {
  return project?.hasRemote === false;
}

export function LocalOnlyBadge({ label = "local only" }: { label?: string }) {
  return (
    <span
      title={LOCAL_ONLY_HINT}
      className="shrink-0 inline-flex items-center px-[5px] h-[15px] rounded-[3px] border border-line font-mono text-[9px] leading-none text-text-dim whitespace-nowrap"
    >
      {label}
    </span>
  );
}
