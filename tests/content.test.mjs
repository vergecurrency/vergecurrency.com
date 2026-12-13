import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const read = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
test("Milestone history is retained with unique identifiers", () => {
  const { milestones } = read("lists/milestones.json");
  assert(milestones.length >= 229);
  assert.equal(
    new Set(milestones.map((item) => item.id)).size,
    milestones.length,
  );
  for (const item of milestones) {
    assert(item.title);
    assert(item.description);
    if (item.infoUrl) assert.match(item.infoUrl, /^https?:\/\//);
  }
});
test("Existing information routes and aliases are preserved", () => {
  const { pages } = read("content/pages.json");
  assert.equal(new Set(pages.map((page) => page.slug)).size, pages.length);
  for (const route of [
    "about",
    "about-us",
    "faq",
    "faq/privacy",
    "faq/wallets",
    "wallets/terms",
    "community/donate",
    "developers",
    "guides",
  ])
    assert(
      pages.some((page) => page.slug === route),
      route,
    );
  assert(pages.every((page) => !/<script\b|onerror\s*=/i.test(page.html)));
});
test("Wallet download links are usable and the iOS release remains active", () => {
  const { wallets } = read("lists/wallets.json");
  for (const wallet of wallets.filter((wallet) => wallet.available))
    assert.match(wallet.url, /^(https?:\/\/|\/)/);
  const ios = wallets.find((wallet) => wallet.os === "iOS");
  assert.equal(ios.available, true);
  assert.match(ios.url, /apps\.apple\.com/);
  assert(!/coming soon/i.test(ios.name));
});
test("Every wallet shown in the directory has a description", () => {
  const { wallets } = read("lists/wallets.json");
  for (const wallet of wallets.filter((wallet) => wallet.os !== "all"))
    assert(wallet.description?.trim(), wallet.name);
});
test("Local font and hero assets are present", () => {
  for (const file of [
    "public/fonts/space-grotesk.ttf",
    "public/fonts/jetbrains-mono.ttf",
    "public/images/verge-retrowave-hero.png",
  ])
    assert(fs.statSync(file).size > 1000, file);
  for (const file of Object.values(read("content/assets.json")))
    assert(fs.existsSync(path.join("public", file)));
});
test("All existing languages are retained", () => {
  for (const language of ["en", "fr", "ru", "ku"]) {
    const resource = read(`content/locales/${language}.json`);
    assert(resource.header);
    assert(resource.home);
  }
});
test("New milestones are chronological and removed content is absent", () => {
  const { milestones } = read("lists/milestones.json");
  const testnet = milestones.find((item) => item.id === "milestone-230");
  const core = milestones.find((item) => item.id === "milestone-231");
  const website = milestones.find((item) => item.id === "milestone-232");
  assert(testnet && core && website);
  assert.deepEqual(
    [testnet.doneDate, core.doneDate, website.doneDate],
    ["29th November 2026", "7th December 2026", "9th December 2026"],
  );
  assert(milestones.indexOf(testnet) < milestones.indexOf(core));
  assert(milestones.indexOf(core) < milestones.indexOf(website));
  assert.equal(testnet.infoUrl, "https://testnet.vergecurrency.com/");
  assert.equal(
    core.infoUrl,
    "https://x.com/vergecurrency/status/2129968627428302884",
  );
  assert.equal(
    website.infoUrl,
    "https://x.com/vergecurrency/status/2130843525579149487",
  );
  assert.match(website.description, /108 contributors/);
  assert.match(website.description, /2017/);
  assert(
    !JSON.stringify(read("lists/team.json")).match(/grandpriest|cryptooza/i),
  );
  assert(
    !read("content/pages.json").pages.some((page) => page.slug === "key-tech"),
  );
});
