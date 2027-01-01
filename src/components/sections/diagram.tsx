import { Arrow } from "@/components/ui/arrow";
import type { Diagram, FlowNode } from "@/content/types";
import { cn } from "@/lib/utils";

type Of<K extends Diagram["kind"]> = Extract<Diagram, { kind: K }>;

/** One diagram per service. All text is HTML, so it wraps, scales and reads aloud. */
export function DiagramFigure({ diagram }: { diagram: Diagram }) {
  switch (diagram.kind) {
    case "flow":
      return (
        <>
          <Flow diagram={diagram} className="hidden lg:block" />
          <Flow diagram={diagram} upright className="lg:hidden" />
        </>
      );
    case "tracks":
      return <Tracks diagram={diagram} />;
    case "range":
      return <Range diagram={diagram} />;
    case "matrix":
      return <Matrix diagram={diagram} />;
    case "horizons":
      return <Horizons diagram={diagram} />;
    case "ladder":
      return <Ladder diagram={diagram} />;
  }
}

/** Boxes joined by lines. `upright` turns the same data from columns into rows. */
function Flow({
  diagram: { stages, links, border },
  upright = false,
  className,
}: {
  diagram: Of<"flow">;
  upright?: boolean;
  className?: string;
}) {
  const deepest = Math.max(...stages.map((stage) => stage.length));
  // Every measure is a share of the figure, so boxes and lines always agree.
  const along = 100 / stages.length;
  const length = along * (upright ? 0.62 : 0.76);
  // First and last boxes touch the edges of the page's column.
  const pitch = (100 - length) / (stages.length - 1);
  const place = new Map<string, { a: number; c: number }>();
  stages.forEach((stage, s) =>
    stage.forEach((node, n) =>
      place.set(node.id, {
        a: length / 2 + pitch * s,
        c: (100 / stage.length) * (n + 0.5),
      }),
    ),
  );
  const breadth = (stage: FlowNode[]) =>
    upright
      ? stage.length === 1
        ? 72
        : 94 / stage.length
      : Math.min(74 / deepest, 46);
  const point = (a: number, c: number) => (upright ? [c, a] : [a, c]);

  return (
    <div
      className={cn("relative", className)}
      style={{
        height: `${upright ? stages.length * 9.5 : Math.max(deepest, 2) * 9.75}rem`,
      }}
    >
      {border && (
        <div
          aria-hidden="true"
          className={cn(
            "absolute border-dashed border-muted-foreground/60 text-caption text-muted-foreground",
            upright
              ? "inset-x-0 h-0 border-t"
              : "inset-y-0 w-0 border-l whitespace-nowrap",
          )}
          style={{
            [upright ? "top" : "left"]:
              `${length / 2 + pitch * (border.after + 0.5)}%`,
          }}
        >
          <span
            className={cn(
              "absolute",
              upright ? "bottom-1 left-0" : "top-0 right-4",
            )}
          >
            {border.from}
          </span>
          <span
            className={cn(
              "absolute",
              upright ? "top-1 left-0" : "top-0 left-4",
            )}
          >
            {border.to}
          </span>
        </div>
      )}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        data-motion={upright ? "draw-down" : "draw"}
        className="absolute inset-0 size-full fill-none stroke-highlight"
      >
        {links.map(([from, to]) => {
          const start = place.get(from)!;
          const end = place.get(to)!;
          const a = start.a + length / 2;
          const b = end.a - length / 2;
          const middle = (a + b) / 2;
          return (
            <path
              key={from + to}
              vectorEffect="non-scaling-stroke"
              strokeWidth="2"
              d={`M${point(a, start.c)}C${point(middle, start.c)} ${point(middle, end.c)} ${point(b, end.c)}`}
            />
          );
        })}
      </svg>
      <ol>
        {stages.map((stage, s) => (
          <li key={stage[0].id} className="contents">
            <ul className="contents">
              {stage.map((node) => {
                const { a, c } = place.get(node.id)!;
                const size = breadth(stage);
                const arrives = links.filter(([, to]) => to === node.id);
                return (
                  <li
                    key={node.id}
                    className={cn(
                      "absolute flex flex-col justify-center border bg-(--node) p-2.5 lg:px-5",
                      s === 0 &&
                        "border-highlight bg-highlight text-highlight-foreground",
                    )}
                    style={
                      upright
                        ? {
                            left: `${c - size / 2}%`,
                            top: `${a - length / 2}%`,
                            width: `${size}%`,
                            height: `${length}%`,
                          }
                        : {
                            left: `${a - length / 2}%`,
                            top: `${c - size / 2}%`,
                            width: `${length}%`,
                            height: `${size}%`,
                          }
                    }
                  >
                    {arrives.map(
                      ([from, , label]) =>
                        label && (
                          <span
                            key={from}
                            className={cn(
                              "text-caption leading-snug font-bold",
                              s === 0 ? "" : "text-link",
                            )}
                          >
                            {label}
                          </span>
                        ),
                    )}
                    <strong className="text-[0.9375rem] leading-tight font-bold lg:text-lg lg:leading-snug">
                      {node.title}
                    </strong>
                    {node.detail && (
                      <span
                        className={cn(
                          "mt-1 text-caption leading-snug max-sm:hidden",
                          s > 0 && "text-muted-foreground",
                        )}
                      >
                        {node.detail}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Overlapping work across phases. */
function Tracks({ diagram: { phases, rows } }: { diagram: Of<"tracks"> }) {
  const columns = { gridTemplateColumns: `repeat(${phases.length}, 1fr)` };
  return (
    <div>
      <ol
        className="hidden border-b pb-3 font-bold sm:grid lg:ml-56"
        style={columns}
      >
        {phases.map((phase) => (
          <li key={phase} className="pr-1">
            {phase}
          </li>
        ))}
      </ol>
      <dl>
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid items-center gap-y-2 border-b py-3 lg:grid-cols-[14rem_1fr]"
          >
            <dt className="flex flex-wrap justify-between gap-x-4">
              <span className="font-bold">{row.label}</span>
              <span className="text-caption text-muted-foreground sm:sr-only">
                {row.bars
                  .map((bar) => `${phases[bar.from]} to ${phases[bar.to - 1]}`)
                  .join(", ")}
              </span>
            </dt>
            <dd className="grid" style={columns}>
              {row.bars.map((bar) => (
                <span
                  key={bar.text}
                  data-motion="draw"
                  className="flex min-h-11 items-center bg-(--node) px-3 py-2 text-caption leading-snug shadow-[inset_3px_0_0_var(--highlight)] lg:px-4 lg:text-body"
                  style={{ gridColumn: `${bar.from + 1} / ${bar.to + 1}` }}
                >
                  {bar.text}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Where independent estimates overlap. Positions are illustrative. */
function Range({ diagram: { methods, overlap } }: { diagram: Of<"range"> }) {
  const band = {
    left: `${overlap.from}%`,
    width: `${overlap.to - overlap.from}%`,
  };
  return (
    <div className="lg:grid lg:grid-cols-[18rem_1fr]">
      <div className="hidden lg:block" />
      <div className="relative mb-3 h-11">
        <p
          className="absolute bottom-0 flex items-end text-caption leading-snug font-bold text-link max-sm:!w-[10rem] lg:text-body"
          style={band}
        >
          {overlap.label}
        </p>
      </div>
      {methods.map((method) => (
        <div key={method.title} className="contents">
          <div className="border-t py-4 lg:py-6">
            <p className="text-subheading font-bold">{method.title}</p>
            <p className="text-muted-foreground">{method.detail}</p>
          </div>
          <div className="relative h-14 lg:h-auto lg:border-t">
            <span
              aria-hidden="true"
              className="absolute inset-y-0 border-x border-dashed border-highlight bg-highlight/15"
              style={band}
            />
            <span
              aria-hidden="true"
              data-motion="draw"
              className="absolute top-1/2 h-5 -translate-y-1/2 bg-highlight"
              style={{
                left: `${method.from}%`,
                width: `${method.to - method.from}%`,
              }}
            />
          </div>
        </div>
      ))}
      <div className="hidden border-t lg:block" />
      <p className="flex justify-between border-t pt-3 text-caption text-muted-foreground">
        <span>Lower</span>
        <span>Illustration only, not to scale</span>
        <span>Higher</span>
      </p>
    </div>
  );
}

function Matrix({ diagram: { columns, rows } }: { diagram: Of<"matrix"> }) {
  return (
    <table className="w-full text-left">
      <thead>
        <tr className="border-b align-bottom text-caption lg:text-body">
          <th scope="col" className="pb-3">
            <span className="sr-only">Area</span>
          </th>
          {columns.map((column) => (
            <th
              key={column}
              scope="col"
              className="w-[17%] px-1 pb-3 text-center font-bold lg:w-36"
            >
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.label} className="border-b">
            <th scope="row" className="py-3.5 pr-3 font-normal">
              <span className="block leading-snug font-bold">{row.label}</span>
              <span className="block text-caption text-muted-foreground max-sm:hidden">
                {row.detail}
              </span>
            </th>
            {row.marks.map((mark, index) => (
              <td
                key={columns[index]}
                className="bg-(--node) bg-clip-padding p-1 text-center"
              >
                {mark && (
                  <>
                    <Arrow className="mx-auto size-5 text-link" />
                    <span className="sr-only">Yes</span>
                  </>
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Each row sees further than the one above it. */
function Horizons({ diagram: { rows } }: { diagram: Of<"horizons"> }) {
  return (
    <ol className="grid gap-2">
      {rows.map((row, index) => (
        <li
          key={row.when}
          data-motion="draw"
          className="grid gap-x-8 gap-y-1 bg-(--node) p-5 shadow-[inset_-4px_0_0_var(--highlight)] lg:w-(--reach) lg:grid-cols-[8rem_1fr] lg:px-7"
          style={
            {
              "--reach": `${52 + (48 * index) / (rows.length - 1)}%`,
            } as React.CSSProperties
          }
        >
          <span className="text-link lg:pt-0.5">{row.when}</span>
          <div>
            <strong className="text-subheading font-bold">{row.title}</strong>
            <p className="text-muted-foreground">{row.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function Ladder({ diagram: { from, to, steps } }: { diagram: Of<"ladder"> }) {
  return (
    <div>
      <ol className="grid items-end gap-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="border-t-4 border-highlight bg-(--node) p-5 lg:min-h-(--rise) lg:p-6"
            style={
              { "--rise": `${11 + index * 3.25}rem` } as React.CSSProperties
            }
          >
            <strong className="text-subheading font-bold">{step.title}</strong>
            <p className="mt-2 text-muted-foreground">{step.detail}</p>
          </li>
        ))}
      </ol>
      <p className="mt-4 flex justify-between gap-6 text-caption text-muted-foreground lg:text-body">
        <span>{from}</span>
        <span className="text-right">{to}</span>
      </p>
    </div>
  );
}
