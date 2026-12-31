import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("worktree cleanup offers only dangling-image prunes", () => {
  const playbook = new URL("../../pstack/skills/poteto-mode/playbooks/worktree-cleanup.md", import.meta.url);
  const text = readFileSync(playbook, "utf8");
  const commands = Array.from(text.matchAll(/`((?:docker|podman) [^`\n]+)`/g), (match) => match[1]);
  assert.deepEqual(commands.sort(), ["docker image prune", "podman image prune"]);
});
