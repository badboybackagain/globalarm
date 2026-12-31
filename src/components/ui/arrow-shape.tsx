/**
 * The rising arrow from the logo, at its exact proportions, as a clip shape.
 * It is a window for photographs. It never replaces or recolours the logo.
 */
export const ARROW_RATIO = 36.232 / 33.691;
export const ARROW_PATH =
  "M13.752 14.021L36.232 14.021L36.232 36.5L27.62 36.5L27.62 29.034C21.601 37.87 10.213 32.275 8.904 47.712L0 47.712C2.1 28.281 16.384 28.716 22.355 22.632L13.752 22.632Z";

export function ArrowClip({ id }: { id: string }) {
  return (
    <svg aria-hidden="true" className="absolute size-0">
      <clipPath id={id} clipPathUnits="objectBoundingBox">
        <path
          d={ARROW_PATH}
          transform={`scale(${1 / 36.232} ${1 / 33.691}) translate(0 -14.021)`}
        />
      </clipPath>
    </svg>
  );
}
