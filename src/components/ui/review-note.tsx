import { showReviewContent } from "@/config/publication";

/** Marks unapproved content. Never rendered in a production build. */
export function ReviewNote({ children }: { children?: string }) {
  if (!showReviewContent || !children) return null;
  return (
    <p className="inline-block border-l-2 border-highlight pl-3 text-caption">
      <strong className="font-bold">Review draft.</strong> {children}
    </p>
  );
}
