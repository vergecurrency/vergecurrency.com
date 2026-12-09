import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const readme = fs.readFileSync("README.md", "utf8");

test("README local links and image assets exist", () => {
  const links = [...readme.matchAll(/\]\(([^)]+)\)|(?:src|srcset)="([^"]+)"/g)]
    .map((match) => match[1] || match[2])
    .filter((href) => !/^(?:https?:|#)/.test(href));
  for (const href of links) assert(fs.existsSync(href.split("#")[0]), href);
});

test("README table artwork matches the current section order", () => {
  const sections = [
    ...readme.matchAll(/src="\.github\/assets\/readme\/table-([^"]+)\.svg"/g),
  ].map((match) => match[1]);
  assert.deepEqual(sections, ["commands", "content", "project-map"]);
  for (const name of sections) {
    for (const suffix of ["", "-mobile"]) {
      const svg = fs.readFileSync(
        path.join(".github/assets/readme", `table-${name}${suffix}.svg`),
        "utf8",
      );
      assert(svg.includes(`<title id="title">${name}</title>`), name);
    }
  }
});

test("README does not retain or regenerate the retired contributor list", () => {
  assert(!/table-people|^## (?:people|contributors)\s*$/im.test(readme));
  assert(!fs.existsSync(".github/assets/readme/table-people.svg"));
  assert(!fs.existsSync(".github/assets/readme/table-people-mobile.svg"));
});

test("README npm scripts exist in this version", () => {
  const { scripts } = JSON.parse(fs.readFileSync("package.json", "utf8"));
  for (const [, script] of readme.matchAll(/npm run ([\w:-]+)/g))
    assert(script in scripts, script);
});
