/**
 * Two release switches, both read when the site is built. Both are closed unless
 * someone opens them, so a host with no settings at all shows approved content only.
 *
 * Content marked `review` still needs the client's approval (testimonials, wealth
 * management, editorial drafts). SHOW_REVIEW_CONTENT=true adds it for a private
 * review. Protect that site with a password: it is never honoured in production.
 */
export const showReviewContent =
  process.env.SHOW_REVIEW_CONTENT === "true" &&
  process.env.APP_ENV !== "production";

/** Search engines are kept out until someone sets SITE_INDEXING=allow. */
export const allowIndexing =
  process.env.APP_ENV === "production" && process.env.SITE_INDEXING === "allow";

export function published<T extends { review?: string }>(items: readonly T[]) {
  return items.filter((item) => showReviewContent || !item.review);
}
