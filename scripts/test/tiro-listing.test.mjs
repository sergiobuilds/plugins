import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

function read(path) {
  return readFileSync(new URL(`../../${path}`, import.meta.url), "utf8");
}

test("Tiro listings describe the searchable content and supported languages consistently", () => {
  const { description } = JSON.parse(read("third_party/tiro/.cursor-plugin/plugin.json"));
  assert.match(description, /meeting notes, transcripts, summaries, and team wikis across 15 languages/);

  const marketplace = JSON.parse(read(".cursor-plugin/marketplace.json"));
  assert.equal(marketplace.plugins.find(plugin => plugin.name === "tiro")?.description, description);

  const row = read("README.md").split("\n").find(line => line.startsWith("| `tiro` |"));
  assert.equal(row?.split("|").at(-2).trim(), description);
  assert.ok(read("third_party/tiro/README.md").split("\n").includes(description));
});
