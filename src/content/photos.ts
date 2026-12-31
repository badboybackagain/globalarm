import arch from "@/assets/photos/arch.jpg";
import ascent from "@/assets/photos/ascent.jpg";
import bridge from "@/assets/photos/bridge.jpg";
import canyon from "@/assets/photos/canyon.jpg";
import concourse from "@/assets/photos/concourse.jpg";
import crossing from "@/assets/photos/crossing.jpg";
import gable from "@/assets/photos/gable.jpg";
import hall from "@/assets/photos/hall.jpg";
import lattice from "@/assets/photos/lattice.jpg";
import night from "@/assets/photos/night.jpg";
import ribs from "@/assets/photos/ribs.jpg";
import rotunda from "@/assets/photos/rotunda.jpg";
import sails from "@/assets/photos/sails.jpg";
import span from "@/assets/photos/span.jpg";
import spiral from "@/assets/photos/spiral.jpg";
import terraces from "@/assets/photos/terraces.jpg";
import tower from "@/assets/photos/tower.jpg";

// Credits and licences: docs/design/ASSET_INVENTORY.md
export const photos = {
  arch: { src: arch, alt: "A long arched bridge above open water" },
  ascent: { src: ascent, alt: "A tower rising to a narrow point" },
  bridge: { src: bridge, alt: "A cable-stayed bridge disappearing into mist" },
  canyon: { src: canyon, alt: "High-rise buildings closing in on open sky" },
  concourse: { src: concourse, alt: "Escalators rising through a concourse" },
  crossing: { src: crossing, alt: "Four towers facing each other across sky" },
  gable: { src: gable, alt: "The sharp corner of a steel and glass building" },
  hall: { src: hall, alt: "The iron and glass roof of an industrial hall" },
  lattice: { src: lattice, alt: "A curved lattice roof of glass triangles" },
  night: { src: night, alt: "Office buildings lit at night" },
  ribs: { src: ribs, alt: "A tall curved wall of bookshelves" },
  rotunda: { src: rotunda, alt: "Curved galleries beneath a glass dome" },
  sails: { src: sails, alt: "Overlapping metal panels on a curved facade" },
  span: { src: span, alt: "The underside of a bridge narrowing to a line" },
  spiral: { src: spiral, alt: "A spiral staircase seen from below" },
  terraces: { src: terraces, alt: "A stepped facade rising to a corner" },
  tower: { src: tower, alt: "A textured tower seen from the street" },
} as const;

export type PhotoKey = keyof typeof photos;
