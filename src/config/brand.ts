// Brand references for places CSS variables cannot reach (metadata, canvas,
// generated images). In components, use the semantic tokens in globals.css.
export const brand = {
  colors: {
    ocean: "#043546",
    teal: "#0085A5",
    emerald: "#1AB284",
    editorialWhite: "#F6F8F7",
    slate: "#52646B",
  },
  assets: {
    logo: "/brand/globalarm-logo.svg",
    mark: "/brand/globalarm-mark.svg",
  },
} as const;
