import { expect, test } from "@playwright/test";

test("page loads without console, page or network errors", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type())) {
      problems.push(message.text());
    }
  });
  page.on("pageerror", (error) => problems.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400) {
      problems.push(`${response.status()} ${response.url()}`);
    }
  });

  await page.goto("/", { waitUntil: "networkidle" });

  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  expect(problems).toEqual([]);
});

test("Satoshi loads from this site and every element type uses it", async ({
  page,
}) => {
  const fontRequests: string[] = [];
  page.on("request", (request) => {
    if (request.resourceType() === "font") fontRequests.push(request.url());
  });
  await page.goto("/", { waitUntil: "networkidle" });

  const result = await page.evaluate(async () => {
    const family = getComputedStyle(document.documentElement)
      .getPropertyValue("--font-satoshi")
      .split(",")[0]
      .trim();
    const host = document.createElement("div");
    host.innerHTML = `<h2>a</h2><a href="#">a</a><button>a</button><input value="a"><select><option>a</option></select><textarea>a</textarea><code>a</code><em>a</em><dialog open>a</dialog>`;
    document.body.append(host);
    await document.fonts.load(`400 16px ${family}`);
    await document.fonts.load(`italic 400 16px ${family}`);

    // Same text, so a width change proves the weight axis is live.
    const width = (weight: number) => {
      const context = document.createElement("canvas").getContext("2d")!;
      context.font = `${weight} 100px ${family}, monospace`;
      return context.measureText("GlobalARM").width;
    };
    const name = family.replaceAll(/["']/g, "");
    return {
      name,
      loaded: [...document.fonts]
        .filter((face) => face.family.replaceAll(/["']/g, "") === name)
        .map((face) => `${face.style} ${face.weight} ${face.status}`)
        .sort(),
      elements: [document.body, ...host.children].map((element) =>
        getComputedStyle(element)
          .fontFamily.split(",")[0]
          .replaceAll(/["']/g, ""),
      ),
      widths: [width(400), width(900)],
    };
  });

  expect(result.name).toMatch(/satoshi/i);
  expect(result.loaded).toEqual([
    "italic 300 900 loaded",
    "normal 300 900 loaded",
  ]);
  expect(new Set(result.elements)).toEqual(new Set([result.name]));
  expect(result.widths[0]).not.toBe(result.widths[1]);
  expect(fontRequests.length).toBeGreaterThan(0);
  for (const url of fontRequests) {
    expect(new URL(url).origin).toBe(new URL(page.url()).origin);
  }
});

test("Tailwind utilities resolve to the brand tokens", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(246, 248, 247)",
  );
  await expect(page.locator("body")).toHaveCSS("color", "rgb(4, 53, 70)");
  // On a light section. Dark ones give the same class a lighter value.
  await expect(
    page
      .locator("section[aria-labelledby=expertise] p.text-muted-foreground")
      .first(),
  ).toHaveCSS("color", "rgb(82, 100, 107)");
  await expect(
    page
      .locator("section[aria-labelledby=leadership] .text-muted-foreground")
      .first(),
  ).toHaveCSS("color", "rgb(191, 212, 216)");
});

test("the unfinished site asks not to be indexed", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex, nofollow",
  );
});
