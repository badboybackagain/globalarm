import { expect, test } from "@playwright/test";

// For a build made with SHOW_REVIEW_CONTENT=true. Run it with the same variable set.
test.skip(
  process.env.SHOW_REVIEW_CONTENT !== "true",
  "Needs a private review build",
);

test("a review build shows drafts, and marks them as drafts", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Selected engagements" }),
  ).toBeVisible();
  expect(await page.getByText("Review draft").count()).toBeGreaterThan(3);
  for (const path of [
    "/insights",
    "/insights/due-diligence-questions",
    "/services/wealth-management",
  ]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByText("Review draft").first()).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - document.body.clientWidth,
      ),
    ).toBeLessThanOrEqual(0);
  }
});
