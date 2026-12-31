/**
 * Two release switches, both read when the site is built.
 *
 * Content marked `review` still needs the client's approval (testimonials,
 * wealth management, editorial drafts). It appears in development and staging,
 * and is left out of production builds, including their routes and sitemap.
 */
export const showReviewContent = process.env.APP_ENV !== "production";

/** Search engines are kept out until someone sets SITE_INDEXING=allow. */
export const allowIndexing =
  process.env.APP_ENV === "production" && process.env.SITE_INDEXING === "allow";

export function published<T extends { review?: string }>(items: readonly T[]) {
  return items.filter((item) => showReviewContent || !item.review);
}
