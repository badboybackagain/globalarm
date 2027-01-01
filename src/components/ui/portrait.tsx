import Image from "next/image";

import placeholder from "@/assets/photos/portrait-placeholder.jpg";
import { leadership } from "@/content/leadership";

/**
 * The supplied photograph, or a labelled stand-in until there is one. The stand-in
 * shows no face on purpose: a recognisable stranger would be taken for the person
 * named beside it. Shown whole, without the corner cut other photographs have.
 */
export function Portrait() {
  const { portrait } = leadership;
  return (
    <figure className="w-full max-w-60 lg:max-w-sm">
      <Image
        src={portrait ?? placeholder}
        alt={portrait ? leadership.name : ""}
        sizes="(min-width: 64rem) 24rem, 15rem"
        className="h-auto w-full"
      />
      {!portrait && (
        <figcaption className="mt-2 text-caption text-muted-foreground">
          Placeholder photograph
        </figcaption>
      )}
    </figure>
  );
}
