import fs from "node:fs";
import { expect, test } from "@playwright/test";
import content from "../../content/pages.json";
import milestoneSource from "../../lists/milestones.json";

test("homepage renders and the responsive layout stays within the viewport", async ({
  page,
}, info) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.locator("main h1")).toHaveText(/VergeCurrency/);
  await expect(
    page.getByRole("link", { name: "Get a wallet", exact: true }).first(),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  const hero = page.locator(".hero-art");
  await expect(hero).toBeVisible();
  expect(
    await hero.evaluate(
      (image: HTMLImageElement) => image.complete && image.naturalWidth > 0,
    ),
  ).toBe(true);
  expect(errors).toEqual([]);
  for (const image of await page.locator(".logo-image img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate(
          (element: HTMLImageElement) =>
            element.complete && element.naturalWidth > 0,
        ),
      )
      .toBe(true);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  fs.mkdirSync(".preview", { recursive: true });
  await page.screenshot({
    path: `.preview/home-${info.project.name}.png`,
    fullPage: true,
    animations: "disabled",
  });
});
test("wallet filters preserve the released iOS download", async ({ page }) => {
  await page.goto("/wallets/");
  await page.getByRole("button", { name: "Mobile & VR", exact: true }).click();
  await page
    .getByRole("combobox", { name: "Platform", exact: true })
    .selectOption("iOS");
  const cards = page.locator(".wallet-download-card");
  await expect(cards).toHaveCount(1);
  await expect(cards.getByRole("heading")).toHaveText("Apple iOS Wallet");
  await expect(
    cards.getByRole("link", { name: "Download", exact: true }),
  ).toHaveAttribute(
    "href",
    "https://apps.apple.com/us/app/verge-wallet/id6755309881",
  );
  await expect(cards).not.toContainText("Coming soon");
});
test("staking filter returns only Verge Core for supported platforms", async ({
  page,
}) => {
  await page.goto("/wallets/");
  const staking = page.getByRole("button", { name: "Staking", exact: true });
  await staking.click();
  await expect(staking).toHaveAttribute("aria-pressed", "true");

  const cards = page.locator(".wallet-download-card");
  await expect(cards.getByRole("heading")).toHaveText([
    "Verge Core Wallet Windows",
    "Verge Core Wallet macOS",
    "Verge Core Wallet Linux",
    "Verge Core Raspberry Pi",
  ]);

  await page
    .getByRole("combobox", { name: "Platform", exact: true })
    .selectOption("Raspberry Pi");
  await expect(cards.getByRole("heading")).toHaveText(
    "Verge Core Raspberry Pi",
  );
  await expect(
    cards.getByRole("link", { name: "Download", exact: true }),
  ).toHaveAttribute(
    "href",
    "https://github.com/vergecurrency/verge/releases/latest",
  );
});
test("wallet cards describe the Docker daemon and Meta VR app", async ({
  page,
}) => {
  await page.goto("/wallets/");
  const cards = page.locator(".wallet-download-card");
  const docker = cards.filter({
    has: page.getByRole("heading", { name: "Verge Docker", exact: true }),
  });
  const meta = cards.filter({
    has: page.getByRole("heading", {
      name: "Verge XVR (Meta VR Platform)",
      exact: true,
    }),
  });
  await expect(docker.locator("p")).toContainText(
    "daemon in a Docker container",
  );
  await expect(meta.locator("p")).toContainText("virtual reality wallet app");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});
test("exchange and vendor searches have real empty and recovery states", async ({
  page,
}) => {
  await page.goto("/get-verge/", { waitUntil: "domcontentloaded" });
  await page
    .getByRole("searchbox", { name: "Search exchanges" })
    .fill("Binance");
  await expect(page.locator(".listing-card")).toHaveCount(2);
  await page.goto("/vendors/");
  await page.getByRole("button", { name: "Travel", exact: true }).click();
  await expect(page.locator(".listing-card").first()).toBeVisible();
  await page
    .getByRole("searchbox", { name: "Search vendors" })
    .fill("nothing-will-match-this");
  await expect(
    page.getByRole("heading", { name: "No businesses found" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.locator(".listing-card")).toHaveCount(24);
});
test("Get Verge opens with the StealthEX widget and no preview or footer", async ({
  page,
}) => {
  await page.route("https://stealthex.io/widget/**", (route) =>
    route.fulfill({ contentType: "text/html", body: "<h1>Exchange</h1>" }),
  );
  await page.goto("/get-verge/");
  const widget = page.locator(".exchange-widget");
  await expect(
    widget
      .frameLocator('iframe[title="StealthEX cryptocurrency exchange"]')
      .getByRole("heading", { name: "Exchange", exact: true }),
  ).toBeVisible();
  await expect(widget.locator(".widget-placeholder")).toHaveCount(0);
  await expect(widget.locator(".widget-footer")).toHaveCount(0);
});
test("milestones can be filtered by year and search", async ({ page }) => {
  await page.goto("/milestones/");
  const latest = [...milestoneSource.milestones].reverse().slice(0, 3);
  for (const [index, milestone] of latest.entries()) {
    const entry = page.locator(".timeline-entry").nth(index);
    await expect(entry).toContainText(milestone.title);
    await expect(entry).toContainText(milestone.doneDate || "In progress");
    const links = entry.getByRole("link");
    await expect(links).toHaveCount(
      Number(Boolean(milestone.infoUrl)) + Number(Boolean(milestone.guide)),
    );
    if (milestone.infoUrl) {
      await expect(links.first()).toHaveAttribute("href", milestone.infoUrl);
    }
    if (milestone.guide) {
      await expect(
        entry.getByRole("link", { name: milestone.guide.label, exact: true }),
      ).toHaveAttribute("href", milestone.guide.href);
    }
  }
  await page
    .getByRole("combobox", { name: "Milestone year" })
    .selectOption("2026");
  await page
    .getByRole("searchbox", { name: "Search milestones" })
    .fill("v26.10.2");
  await expect(page.locator(".timeline-entry")).toHaveCount(1);
  await expect(page.locator(".timeline-entry")).toContainText(
    "29th October 2026",
  );
});
test("search dialog, keyboard dismissal and mobile navigation work", async ({
  page,
}, info) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: "Search the site", exact: true })
    .click();
  await page.getByRole("searchbox", { name: "Search pages" }).fill("wallet");
  await expect(
    page.getByRole("dialog").getByRole("link", { name: /Verge wallets/ }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  if (info.project.name === "mobile") {
    await page.getByRole("button", { name: "Open navigation" }).click();
    await page.locator(".mobile-explore summary").click();
    await page
      .locator("#mobile-navigation")
      .getByRole("link", { name: "Vendors", exact: true })
      .click();
    await expect(page).toHaveURL(/vendors/);
    await expect(page.locator("#mobile-navigation")).not.toBeVisible();
  }
});
test("language preference persists and article routes remain available", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("combobox", { name: "Language", exact: true })
    .selectOption("fr");
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await page.goto("/faq/wallets/");
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page.locator(".article-body")).not.toBeEmpty();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});
test("press links open in a new tab and StealthEX is available", async ({
  page,
}) => {
  await page.goto("/");
  const links = page.locator(".mentions-strip > a");
  await expect(links).toHaveCount(12);
  for (const link of await links.all())
    await expect(link).toHaveAttribute("target", "_blank");
  const frame = page.locator(
    'iframe[title="StealthEX cryptocurrency exchange"]',
  );
  await expect(frame).toHaveCount(0);
  await page
    .getByRole("button", { name: "Open exchange", exact: true })
    .click();
  await expect(frame).toHaveAttribute("src", /stealthex\.io/);
});
test("blockchain specs has its own navigation item and responsive protocol diagrams", async ({
  page,
}, info) => {
  await page.goto("/");
  await expect(
    page.getByRole("link", { name: "Learn about StealthPQ", exact: true }),
  ).toHaveAttribute("href", "/blockchain-specs/#stealthpq");
  if (info.project.name === "mobile")
    await page.getByRole("button", { name: "Open navigation" }).click();
  const navigation = page.getByRole("navigation", {
    name:
      info.project.name === "mobile" ? "Mobile navigation" : "Main navigation",
    exact: true,
  });
  await navigation
    .getByRole("link", { name: "Blockchain specs", exact: true })
    .click();
  await expect(page).toHaveURL(/blockchain-specs/);
  await expect(page.locator("h1")).toHaveText("Blockchain specs.");
  const highlightedTerms = page.locator(".protocol-page .pq-highlight");
  // biome-ignore lint/performance/useDomNodeTextContent: Rendered block boundaries must separate terms when checking visible copy.
  const displayedText = await page.locator(".protocol-page").innerText();
  const terms =
    displayedText.match(
      /\bpost-quantum(?:\s+(?:address(?:es)?|pos|smsg))?\b/gi,
    ) || [];
  expect(terms.length).toBeGreaterThan(25);
  await expect(highlightedTerms).toHaveCount(terms.length);
  for (const term of await highlightedTerms.all()) {
    await expect(term).toHaveText(
      /^Post-Quantum(?:\s+(?:address(?:es)?|PoS|SMSG))?$/,
    );
    await expect(term).toHaveCSS("color", "rgb(255, 92, 206)");
    expect((await term.boundingBox())?.height).toBeGreaterThan(8);
    await expect(term).toHaveCSS(
      "text-shadow",
      /rgba\(255, 92, 206, 0\.333\) 0px 0px 8px/,
    );
  }
  await expect(page.locator(".protocol-page")).not.toContainText(/\bPQ[\w-]*/i);
  await expect(
    page.locator('.protocol-jump-nav a[href="#pq-addresses"] .pq-highlight'),
  ).toHaveText("Post-Quantum addresses");
  await expect(page.locator("#pq-addresses .eyebrow .pq-highlight")).toHaveText(
    "Post-Quantum addresses",
  );
  await expect(page.locator("#pq-addresses")).toContainText("2-of-3");
  await expect(
    page.locator(".protocol-jump-nav").getByRole("link", { name: "StealthPQ" }),
  ).toHaveAttribute("href", "#stealthpq");
  await page
    .locator(".activation-track")
    .getByRole("link", { name: "StealthPQ" })
    .click();
  await expect(page).toHaveURL(/\/blockchain-specs\/#stealthpq$/);
  await expect(page.locator("#stealthpq")).toContainText("9,759,120");
  await expect(
    page.getByRole("link", { name: "Set up StealthPQ in Verge-Qt" }),
  ).toHaveAttribute(
    "href",
    /pq-stealth-addresses\.md#receive-and-send-in-verge-qt$/,
  );
  await page
    .getByRole("button", { name: "Public testnet", exact: true })
    .click();
  await expect(page.locator(".activation-track")).toContainText("5,000");
  await expect(page.locator(".activation-track")).not.toContainText(
    "9,780,000",
  );
  const stake = page.getByRole("slider", {
    name: "Your eligible bond",
    exact: true,
  });
  await stake.focus();
  await stake.press("Home");
  await stake.press("ArrowRight");
  await expect(page.locator(".stake-share-legend output")).toContainText(
    "2.2%",
  );
  await expect(page.locator(".katex-mathml math")).toHaveCount(4);
  await expect(page.locator(".messaging-diagram")).toContainText("OFF-CHAIN");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.screenshot({
    path: `.preview/blockchain-specs-${info.project.name}.png`,
    fullPage: true,
    animations: "disabled",
  });
});
test("consensus explorer and faucet links follow the selected network", async ({
  page,
  context,
}, info) => {
  for (const host of [
    "mempool.vergecurrency.com",
    "testnet.vergecurrency.com",
    "faucet.testnet.vergecurrency.com",
  ]) {
    await context.route(`https://${host}/**`, (route) =>
      route.fulfill({
        status: 200,
        contentType: "text/html",
        body: "<title>Network resource</title>",
      }),
    );
  }
  await page.goto("/blockchain-specs/");
  const boundary = page.locator(".activation-diagram");
  const explorer = boundary.getByRole("link", {
    name: /explorer \(opens in a new tab\)/,
  });
  const faucet = boundary.getByRole("link", {
    name: "Public testnet faucet (opens in a new tab)",
    exact: true,
  });
  await expect(explorer).toHaveAttribute(
    "href",
    "https://mempool.vergecurrency.com",
  );
  await expect(explorer).toHaveText("Mainnet explorer");
  await expect(faucet).toHaveCount(0);
  const openLink = async (link: typeof explorer, destination: string) => {
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    const popup = page.waitForEvent("popup");
    await link.click();
    const tab = await popup;
    await expect(tab).toHaveURL(destination);
    await tab.close();
  };
  await openLink(explorer, "https://mempool.vergecurrency.com/");
  await boundary.screenshot({
    path: `.preview/consensus-mainnet-${info.project.name}.png`,
  });
  await boundary
    .getByRole("button", { name: "Public testnet", exact: true })
    .click();
  await expect(explorer).toHaveAttribute(
    "href",
    "https://testnet.vergecurrency.com",
  );
  await expect(explorer).toHaveText("Testnet explorer");
  await expect(faucet).toHaveAttribute(
    "href",
    "https://faucet.testnet.vergecurrency.com",
  );
  await openLink(explorer, "https://testnet.vergecurrency.com/");
  await openLink(faucet, "https://faucet.testnet.vergecurrency.com/");
  await expect(
    boundary.getByRole("button", { name: "Public testnet", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  expect(new URL(page.url()).pathname).toBe("/blockchain-specs/");
  await boundary.screenshot({
    path: `.preview/consensus-testnet-${info.project.name}.png`,
  });
  await boundary.getByRole("button", { name: "Mainnet", exact: true }).click();
  await expect(explorer).toHaveAttribute(
    "href",
    "https://mempool.vergecurrency.com",
  );
  await expect(faucet).toHaveCount(0);
});
test("retired technology page and removed team member are no longer public", async ({
  page,
}) => {
  await page.goto("/verge-team/");
  await expect(page.locator("main")).not.toContainText(
    /grandpriest|cryptooza/i,
  );
  await expect(page.locator('img[src*="grandpriest"]')).toHaveCount(0);
  const oldPage = await page.request.get("/key-tech/");
  expect(oldPage.status()).toBe(404);
});
test("Vendors lives under Explore while blockchain specs remains primary", async ({
  page,
}, info) => {
  await page.goto("/");
  if (info.project.name === "mobile") {
    await page.getByRole("button", { name: "Open navigation" }).click();
    await expect(
      page.locator("#mobile-navigation > a[href='/vendors/']"),
    ).toHaveCount(0);
    await page.locator(".mobile-explore summary").click();
    await page
      .locator(".mobile-explore")
      .getByRole("link", { name: "Vendors", exact: true })
      .click();
  } else {
    await expect(
      page.locator(".desktop-navigation > a[href='/vendors/']"),
    ).toHaveCount(0);
    await page.getByRole("button", { name: "Explore", exact: true }).click();
    await page
      .locator("#explore-menu")
      .getByRole("link", { name: /Vendors/ })
      .click();
  }
  await expect(page).toHaveURL(/vendors/);
});
test("Explorer opens the blockchain explorer in a separate tab", async ({
  page,
  context,
}, info) => {
  await context.route("https://mempool.vergecurrency.com/**", (route) =>
    route.fulfill({
      status: 200,
      contentType: "text/html",
      body: "<title>Explorer</title>",
    }),
  );
  await page.goto("/");
  if (info.project.name === "mobile")
    await page.getByRole("button", { name: "Open navigation" }).click();
  const navigation = page.getByRole("navigation", {
    name:
      info.project.name === "mobile" ? "Mobile navigation" : "Main navigation",
    exact: true,
  });
  const link = navigation.getByRole("link", {
    name: "Explorer (opens in a new tab)",
    exact: true,
  });
  await expect(link).toHaveAttribute(
    "href",
    "https://mempool.vergecurrency.com",
  );
  await expect(link).toHaveAttribute("target", "_blank");
  await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  const newTab = page.waitForEvent("popup");
  await link.click();
  const explorer = await newTab;
  await expect(explorer).toHaveURL("https://mempool.vergecurrency.com/");
  expect(new URL(page.url()).pathname).toBe("/");
  await explorer.close();
});
test("header controls wait for hydration before accepting the first click", async ({
  page,
}, info) => {
  let releaseScripts: () => void = () => {};
  const gate = new Promise<void>((resolve) => {
    releaseScripts = resolve;
  });
  await page.route("**/_next/static/chunks/*.js", async (route) => {
    await gate;
    await route.continue();
  });
  try {
    await page.goto("/", { waitUntil: "commit" });
    const control = page.getByRole("button", {
      name:
        info.project.name === "mobile" ? "Open navigation" : "Search the site",
      exact: true,
    });
    await expect(control).toBeDisabled();
    releaseScripts();
    await control.click();
    await expect(
      info.project.name === "mobile"
        ? page.getByRole("navigation", {
            name: "Mobile navigation",
            exact: true,
          })
        : page.getByRole("dialog"),
    ).toBeVisible();
  } finally {
    releaseScripts();
  }
});
test("information routes and slash variants remain available", async ({
  request,
}, info) => {
  test.skip(
    info.project.name !== "desktop",
    "Route responses are viewport-independent.",
  );
  const paths = [
    "/",
    "/wallets",
    "/wallets/",
    "/blockchain-specs/",
    "/milestones/",
    "/get-verge/",
    "/vendors/",
    "/community/",
    "/verge-team/",
    ...content.pages.map((page) => `/${page.slug}/`),
  ];
  for (const path of [...new Set(paths)]) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
  }
});
test("Community shows Bluesky and Twitch links with their logos", async ({
  page,
}) => {
  await page.goto("/community/");
  for (const [name, url] of [
    ["Bluesky", "https://bsky.app/profile/vergecurrency.com"],
    ["Twitch", "https://www.twitch.tv/sunerok"],
  ]) {
    const card = page.getByRole("link", { name: new RegExp(name) });
    await expect(card).toHaveAttribute("href", url);
    await expect(card).toHaveAttribute("target", "_blank");
    const icon = card.getByAltText(name, { exact: true });
    await icon.scrollIntoViewIfNeeded();
    await expect
      .poll(() => icon.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
  }
});
test("developer quick starts link to testnet tools and copy commands", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/developers/");
  const explorer = page.getByRole("link", {
    name: "Testnet explorer",
    exact: true,
  });
  const faucet = page.getByRole("link", {
    name: "Testnet faucet",
    exact: true,
  });
  await expect(explorer).toHaveAttribute(
    "href",
    "https://testnet.vergecurrency.com",
  );
  await expect(faucet).toHaveAttribute(
    "href",
    "https://faucet.vergecurrency.com",
  );
  await expect(explorer).toHaveAttribute("target", "_blank");
  await expect(faucet).toHaveAttribute("target", "_blank");

  const contents = page.getByRole("navigation", { name: "On this page" });
  await contents.getByRole("link", { name: "Docker", exact: true }).click();
  await expect(page).toHaveURL(/#docker$/);
  const docker = page.getByRole("region", { name: "Docker Verge Daemon" });
  const command = docker.locator("pre").filter({ hasText: "docker run" });
  await docker
    .getByRole("button", { name: "Copy Start the testnet container (Bash)" })
    .click();
  await expect(
    docker.getByRole("status").filter({ hasText: "Copied to clipboard" }),
  ).toBeAttached();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied.replaceAll("\r\n", "\n")).toBe(await command.textContent());
  expect(copied).toContain("vergecurrency/verge:latest");
  expect(copied).toContain("--pull=always");
  expect(copied).toContain("-testnet getblockchaininfo");
  expect(copied).not.toContain("-p 20104");

  for (const name of [
    "Bitcore Lib XVG",
    "Node.js",
    "Python",
    "PHP",
    "Ruby",
    "Bitcore",
  ]) {
    await expect(
      page.getByRole("region", { name, exact: true }).locator("pre").first(),
    ).toBeVisible();
  }
});
test("key pages remain framed at narrow, tablet and wide desktop widths", async ({
  page,
}, info) => {
  test.skip(
    info.project.name !== "desktop",
    "Additional responsive viewport sweep.",
  );
  for (const width of [320, 768, 1024, 1280, 1920]) {
    await page.setViewportSize({ width, height: width < 700 ? 844 : 1000 });
    for (const path of [
      "/",
      "/wallets/",
      "/blockchain-specs/",
      "/developers/",
    ]) {
      await page.goto(path);
      await expect(page.locator("main h1")).toBeVisible();
      if (path === "/blockchain-specs/") {
        await page
          .getByRole("button", { name: "Public testnet", exact: true })
          .click();
        await expect(
          page.locator(".activation-actions").getByRole("link", {
            name: "Public testnet faucet (opens in a new tab)",
            exact: true,
          }),
        ).toBeVisible();
      }
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${path} at ${width}px`,
      ).toBe(true);
      const navLinks = page.locator(".desktop-navigation > a");
      if (width > 960) {
        const boxes = await navLinks.evaluateAll((elements) =>
          elements.map((element) => {
            const r = element.getBoundingClientRect();
            return {
              left: r.left,
              right: r.right,
              width: r.width,
              text: element.textContent,
            };
          }),
        );
        for (let index = 1; index < boxes.length; index++)
          expect(boxes[index].left).toBeGreaterThanOrEqual(
            boxes[index - 1].right,
          );
      }
      await page.screenshot({
        path: `.preview/${path === "/" ? "home" : path.split("/")[1]}-${width}.png`,
        animations: "disabled",
      });
    }
  }
});
