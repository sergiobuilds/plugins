import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("drive reports a blocker and stops when only pre-existing failures remain", () => {
  const playbook = readFileSync(new URL("../../pstack/skills/poteto-mode/playbooks/babysit.md", import.meta.url), "utf8");
  const rule = playbook.split(/\n(?=- )/).find((bullet) => /pre-existing/i.test(bullet));
  assert.ok(rule, "Babysit needs a rule for pre-existing CI failures");
  assert.match(rule, /`drive`/);
  assert.match(rule, /base/i);
  assert.match(rule, /report.*block(?:er|ed)/is);
  assert.match(rule, /\bstop\b/i);
});
