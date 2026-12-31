import { createCn } from "cn/config";

// Registers the custom names from globals.css. Without this, `cn` reads
// `text-display` as a colour and drops it when a real text colour follows.
export const cn = createCn({
  extend: {
    theme: {
      text: ["display", "title", "heading", "subheading", "body", "caption"],
      container: ["page", "content", "prose"],
      shadow: ["raised", "overlay"],
      ease: ["standard", "entrance", "exit"],
      spacing: ["gutter", "section"],
    },
  },
});
