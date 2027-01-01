import { expect, test, type Page } from "@playwright/test";

const names = [
  "Raise capital",
  "Expand internationally",
  "Buy, sell or merge",
  "Assess a financial risk",
  "Strengthen financial operations",
  "Resolve debt or regulatory pressure",
];

const selected = (page: Page) =>
  page.locator('[data-objectives] [role="tab"][aria-selected="true"]');
const running = (page: Page) => page.locator("[data-objectives][data-running]");

/** Opens the homepage with the selector on screen and the pointer out of the way. */
async function open(page: Page) {
  await page.mouse.move(2, 2);
  await page.goto("/");
  await page
    .locator("[data-objectives]")
    .evaluate((node) =>
      node.scrollIntoView({ block: "start", behavior: "instant" }),
    );
  await expect(running(page)).toBeVisible();
}

test("objectives rotate in order, every three seconds, and start again", async ({
  page,
}) => {
  test.setTimeout(45_000);
  await open(page);
  await expect(selected(page)).toHaveText(names[0]);
  const section = page.locator("section[aria-labelledby=objectives]");
  // Counts time and height inside the page, so a slow test machine cannot skew them.
  const log = await section.evaluate(
    (node) =>
      new Promise<{ name: string; at: number; heights: number[] }[]>(
        (resolve) => {
          const seen: { name: string; at: number; heights: number[] }[] = [];
          const sizes = new Set<number>();
          const frame = () => {
            sizes.add(Math.round(node.getBoundingClientRect().height));
            const name = node.querySelector(
              '[role="tab"][aria-selected="true"]',
            )!.textContent!;
            if (seen.at(-1)?.name !== name) {
              const panel = [
                ...node.querySelectorAll<HTMLElement>('[role="tabpanel"]'),
              ].filter(
                (item) => getComputedStyle(item).visibility !== "hidden",
              );
              if (panel.length !== 1) sizes.add(-1);
              seen.push({ name, at: performance.now(), heights: [...sizes] });
            }
            if (seen.length === 8) resolve(seen);
            else requestAnimationFrame(frame);
          };
          frame();
        },
      ),
  );
  expect(log.map((entry) => entry.name)).toEqual(
    [...names, ...names].slice(0, 8),
  );
  for (let i = 2; i < log.length; i++) {
    const gap = log[i].at - log[i - 1].at;
    expect(gap).toBeGreaterThan(2850);
    expect(gap).toBeLessThan(3600);
  }
  expect(log.at(-1)!.heights, "one height, one visible panel").toHaveLength(1);
});

test("hovering an objective selects it and holds it, and leaving resumes", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "desktop", "Needs a mouse");
  await open(page);
  const root = page.locator("[data-objectives]");
  for (const name of [names[4], names[1], names[3]]) {
    await root.getByRole("tab", { name }).hover();
    await expect(selected(page)).toHaveText(name);
    await expect(running(page)).toHaveCount(0);
  }
  // Still held over the panel and its links.
  const link = root.getByRole("tabpanel").getByRole("link").last();
  await link.hover();
  await expect(running(page)).toHaveCount(0);
  await page.waitForTimeout(3400);
  await expect(selected(page)).toHaveText(names[3]);

  await page.mouse.move(2, 2);
  await expect(running(page)).toBeVisible();
  await page.waitForTimeout(2300);
  await expect(selected(page)).toHaveText(names[3]);
  await expect(selected(page)).toHaveText(names[4], { timeout: 2000 });
});

test("a pointer that only crosses a row does not select it", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "desktop", "Needs a mouse");
  await open(page);
  // Enters and leaves within one task, far quicker than the delay.
  await page.getByRole("tab", { name: names[2] }).evaluate((node) => {
    const options = { bubbles: true, pointerType: "mouse" };
    node.dispatchEvent(new PointerEvent("pointerover", options));
    node.dispatchEvent(
      new PointerEvent("pointerout", {
        ...options,
        relatedTarget: document.body,
      }),
    );
  });
  await page.waitForTimeout(400);
  await expect(selected(page)).toHaveText(names[0]);
});

test("choosing an objective shows it, and rotation continues from there", async ({
  page,
}, info) => {
  await open(page);
  const tab = page.getByRole("tab", { name: names[3] });
  await expect(tab).toHaveCSS("cursor", "pointer");
  const box = (await tab.boundingBox())!;
  const list = (await page.getByRole("tablist").boundingBox())!;
  expect(box.width).toBeCloseTo(list.width, 0);
  // The far end of the row, away from the words.
  const position = { x: box.width - 6, y: box.height / 2 };
  if (info.project.name === "mobile") await tab.tap({ position });
  else await tab.click({ position });
  await expect(selected(page)).toHaveText(names[3]);
  await expect(
    page.getByRole("heading", { name: /What actually happened/ }),
  ).toBeVisible();
  // Held while the mouse stays, or after a touch.
  await expect(running(page)).toHaveCount(0);
  if (info.project.name === "mobile") {
    await page.locator("#objectives").evaluate(() => {
      document.body.dispatchEvent(
        new PointerEvent("pointerdown", {
          bubbles: true,
          pointerType: "touch",
        }),
      );
    });
  } else await page.mouse.move(2, 2);
  await expect(selected(page)).toHaveText(names[4], { timeout: 4500 });
});

test("keyboard focus pauses rotation until it leaves", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "desktop", "Needs a keyboard");
  await open(page);
  const first = page.getByRole("tab", { name: names[0] });
  await first.focus();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Shift+Tab");
  await expect(first).toBeFocused();
  await expect(running(page)).toHaveCount(0);
  await page.waitForTimeout(3400);
  await expect(selected(page)).toHaveText(names[0]);
  await first.blur();
  await expect(running(page)).toBeVisible();
});

test("rotation stops off screen, in a hidden tab and behind another page", async ({
  page,
}) => {
  await open(page);
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await expect(running(page)).toHaveCount(0);
  await page
    .locator("[data-objectives]")
    .evaluate((node) =>
      node.scrollIntoView({ block: "start", behavior: "instant" }),
    );
  await expect(running(page)).toBeVisible();
  const setHidden = (hidden: boolean) =>
    page.evaluate((value) => {
      Object.defineProperty(document, "hidden", {
        value,
        configurable: true,
      });
      document.dispatchEvent(new Event("visibilitychange"));
    }, hidden);
  await setHidden(true);
  await expect(running(page)).toHaveCount(0);
  await setHidden(false);
  await expect(running(page)).toBeVisible();

  // Leaving through a link and coming back must not leave it stuck.
  await page
    .getByRole("tabpanel")
    .getByRole("link", { name: "Loan Syndication" })
    .first()
    .click();
  await expect(page).toHaveURL(/loan-syndication$/);
  await page.mouse.move(2, 2);
  await page.goBack();
  await page
    .locator("[data-objectives]")
    .evaluate((node) =>
      node.scrollIntoView({ block: "start", behavior: "instant" }),
    );
  await expect(running(page)).toBeVisible();
});

test("nothing moves by itself for people who prefer reduced motion", async ({
  browser,
}) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/");
  await page.locator("[data-objectives]").scrollIntoViewIfNeeded();
  await page.waitForTimeout(3400);
  await expect(selected(page)).toHaveText(names[0]);
  await page.getByRole("tab", { name: names[2] }).click();
  await expect(selected(page)).toHaveText(names[2]);
  await context.close();
});
