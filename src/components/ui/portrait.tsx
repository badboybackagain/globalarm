import Image from "next/image";

import placeholder from "@/assets/photos/leadership/temporary-placeholder-executive.webp";
import { leadership } from "@/content/leadership";

/**
 * The supplied photograph, or a stock one until there is one. The label under the
 * stock photograph must stay: without it a stranger is taken for the person named
 * beside it. Shown whole, without the corner cut other photographs have.
 */
export function Portrait() {
  const { portrait } = leadership;
  return (
    <figure className="w-full max-w-60 lg:max-w-sm">
      <Image
        src={portrait ?? placeholder}
        alt={portrait ? leadership.name : "A businessman in an office corridor"}
        sizes="(min-width: 64rem) 24rem, 15rem"
        className="h-auto w-full"
      />
      {!portrait && (
        <figcaption className="mt-2 text-caption text-muted-foreground">
          Temporary placeholder. This is not {leadership.name}.
        </figcaption>
      )}
    </figure>
  );
}
