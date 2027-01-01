import { expect, test, type Page } from "@playwright/test";

// Home, a page of each kind, and every service layout.
const sample = [
  "/",
  "/about",
  "/services",
  "/services/corporate-finance",
  "/services/debt-restructuring",
  "/services/ecb-compliance",
  "/services/forensic-audit",
  "/services/enterprise-valuation",
  "/services/wealth-management",
  "/industries",
  "/insights",
  "/insights/due-diligence-questions",
  "/resources",
  "/contact",
  "/privacy",
  "/disclaimer",
];

function watch(page: Page) {
  const problems: string[] = [];
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type()))
      problems.push(message.text());
  });
  page.on("pageerror", (error) => problems.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400)
      problems.push(`${response.status()} ${response.url()}`);
  });
  return problems;
}

const overflow = (page: Page) =>
  page.evaluate(
    () => document.documentElement.scrollWidth - document.body.clientWidth,
  );

for (const path of sample) {
  test(`${path} loads cleanly and fits the screen`, async ({ page }) => {
    const problems = watch(page);
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    // Pass every lazy image and scroll trigger.
    await page.evaluate(async () => {
      const height = document.documentElement.scrollHeight;
      for (let y = 0; y < height; y += innerHeight * 0.8) {
        scrollTo({ top: y, behavior: "instant" });
        await new Promise((resolve) => setTimeout(resolve, 60));
      }
    });
    await page.waitForLoadState("networkidle");
    expect(await overflow(page)).toBeLessThanOrEqual(0);
    expect(problems).toEqual([]);
  });
}

test("every internal link works, with its own title and description", async ({
  request,
}, info) => {
  test.skip(info.project.name !== "desktop", "Same HTML on every device");
  const queue = ["/"];
  const seen = new Set(queue);
  const titles = new Map<string, string>();
  const ids = new Map<string, string>();
  const anchors: string[] = [];
  while (queue.length) {
    const path = queue.shift()!;
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    const html = await response.text();
    ids.set(path, html);
    const title = html.match(/<title>(.*?)<\/title>/)?.[1] ?? "";
    expect(titles.get(title), `${path} repeats a title`).toBeUndefined();
    titles.set(title, path);
    expect(html, path).toMatch(/<meta name="description" content="[^"]{40,}/);
    expect(html.match(/<h1/g), path).toHaveLength(1);
    for (const [, href] of html.matchAll(/<a[^>]*? href="(\/[^"]*)"/g)) {
      const [target, hash] = href.split("?")[0].split("#");
      if (hash) anchors.push(`${target}#${hash}`);
      if (!seen.has(target)) {
        seen.add(target);
        queue.push(target);
      }
    }
  }
  for (const anchor of anchors) {
    const [target, hash] = anchor.split("#");
    expect(ids.get(target), anchor).toContain(`id="${hash}"`);
  }
  // Home, 6 divisions, 15 services, 7 articles and 8 other pages.
  expect(seen.size).toBe(37);
});

test("unknown addresses return a helpful 404", async ({ page }) => {
  for (const path of ["/nothing-here", "/services/none", "/insights/none"]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "This page is not here",
    );
  }
});

test("search engines are kept out of a test build", async ({ request }) => {
  expect(await (await request.get("/robots.txt")).text()).toContain(
    "Disallow: /",
  );
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/services/loan-syndication");
  expect(sitemap).not.toContain("wealth-management");
  expect(sitemap).not.toContain("/insights/");
});

test("the logo keeps its original file and proportions", async ({ page }) => {
  await page.goto("/");
  const logo = page.getByRole("banner").getByRole("img").first();
  await expect(logo).toHaveAttribute("src", "/brand/globalarm-logo.svg");
  const box = (await logo.boundingBox())!;
  expect(box.width / box.height).toBeCloseTo(146.843 / 47.712, 1);
});

test("the expertise menu works from the keyboard", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "Desktop navigation");
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Expertise" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  // Tab reaches each area, which shows its services.
  const panel = page.locator("[data-expertise-panel]");
  const area = panel.getByRole("link", { name: "Strategic Finance" });
  const link = panel.getByRole("link", { name: "Virtual CFO" });
  await expect(area).toBeVisible();
  await expect(link).toBeHidden();
  await area.focus();
  await expect(link).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(link).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(trigger).toBeFocused();
  await page.keyboard.press("Enter");
  await area.hover();
  await link.click();
  await expect(page).toHaveURL(/virtual-cfo$/);
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
});

test("the mobile menu opens, traps focus and closes", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "mobile", "Mobile navigation");
  await page.goto("/");
  const open = page.getByRole("button", { name: "Menu" });
  await open.click();
  const menu = page.getByRole("dialog", { name: "Menu" });
  await expect(menu).toBeVisible();
  for (let i = 0; i < 20; i++) await page.keyboard.press("Tab");
  expect(
    await menu.evaluate((node) => node.contains(document.activeElement)),
  ).toBe(true);
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(open).toBeFocused();
  await open.click();
  await menu.getByRole("button", { name: /Risk, Forensics/ }).click();
  await menu.getByRole("link", { name: "Forensic Audit" }).click();
  await expect(page).toHaveURL(/forensic-audit$/);
  await expect(menu).toBeHidden();
});

test("objectives respond to arrow keys", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("tab", { name: "Raise capital" }).click();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("tab", { name: "Expand internationally" }),
  ).toHaveAttribute("aria-selected", "true");
  await expect(
    page.getByRole("heading", { name: "Which market first" }),
  ).toBeVisible();
});

test("the enquiry form validates, sends nothing and claims nothing", async ({
  page,
}) => {
  await page.goto("/services/fema-advisory");
  await page
    .getByRole("link", { name: "Discuss a cross-border transaction" })
    .first()
    .click();
  await expect(page.getByLabel("Subject")).toHaveValue("fema-advisory");

  const sent: string[] = [];
  page.on("request", (request) => {
    if (request.method() !== "GET" || request.url().includes("asha"))
      sent.push(`${request.method()} ${request.url()}`);
  });
  const submit = page.getByRole("button", { name: "Check my enquiry" });
  await submit.click();
  await expect(page.getByLabel("Name", { exact: true })).toBeFocused();
  await expect(page.getByText("Enter your name.")).toBeVisible();
  await page.getByLabel("Name", { exact: true }).fill("Asha Rao");
  await expect(page.getByText("Enter your name.")).toBeHidden();
  await page.getByLabel("Organisation").fill("Example Works");
  await page.getByLabel("Work email").fill("asha@example.com");
  await page
    .getByLabel("Your requirement")
    .fill("We are acquiring a small company abroad.");
  await page.getByRole("checkbox").check();
  await submit.click();

  const status = page.getByRole("status");
  await expect(status).toContainText("Nothing has been sent yet");
  await expect(status.getByRole("link", { name: "email" })).toHaveAttribute(
    "href",
    /^mailto:rahul@globalarm\.in\?subject=Enquiry%3A%20FEMA/,
  );
  await expect(page.getByText(/thank you|message sent|received/i)).toHaveCount(
    0,
  );
  expect(sent).toEqual([]);
  expect(page.url()).not.toContain("asha");
});

test("reduced motion shows everything at once", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const altered = await page.evaluate(
    () =>
      [...document.querySelectorAll<HTMLElement>("main *")].filter(
        (node) =>
          node.className.toString().includes("split-line") ||
          node.style.clipPath.includes("polygon") ||
          node.style.transform,
      ).length,
  );
  expect(altered).toBe(0);
  await context.close();
});

test("motion cleans up after itself across navigation", async ({
  page,
}, info) => {
  const problems = watch(page);
  await page.goto("/");
  await expect(page.locator("[data-intro-done]")).toHaveCount(
    info.project.name === "desktop" ? 1 : 0,
  );
  await page.waitForTimeout(2600);
  // The headline is plain text again once it has played.
  await expect(page.locator("h1 .split-line")).toHaveCount(0);
  for (let i = 0; i < 2; i++) {
    await page
      .getByRole("main")
      .getByRole("link", { name: "Explore our expertise" })
      .click();
    await expect(page).toHaveURL(/services$/);
    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
    await expect(
      page.getByRole("heading", { name: "Financial clarity" }),
    ).toBeVisible();
  }
  await expect(page.locator(".pin-spacer")).toHaveCount(0);
  expect(problems).toEqual([]);
});

test("without JavaScript, content shows and the form leaks nothing", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "A border changes" }),
  ).toBeVisible();
  await page.goto("/contact");
  await page.getByLabel("Name", { exact: true }).fill("Asha Rao");
  await page.getByRole("button", { name: "Check my enquiry" }).click();
  await page.waitForTimeout(300);
  expect(page.url()).toMatch(/\/contact$/);
  await context.close();
});

test("the header steps aside when reading down and returns", async ({
  page,
}) => {
  await page.goto("/services/forensic-audit");
  const header = page.getByRole("banner");
  const bottom = async () => {
    const box = (await header.boundingBox())!;
    return box.y + box.height;
  };
  // The first scroll only confirms that the page is ready.
  await page.evaluate(() => scrollTo({ top: 400, behavior: "instant" }));
  await expect(header).toHaveAttribute("data-scrolled");
  await page.evaluate(() => scrollTo({ top: 1500, behavior: "instant" }));
  await expect.poll(bottom).toBeLessThanOrEqual(0);
  await page.evaluate(() => scrollTo({ top: 1300, behavior: "instant" }));
  await expect.poll(bottom).toBeGreaterThan(60);
});
