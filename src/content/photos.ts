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

import interchange from "@/assets/photos/interchange.jpg";
import railyard from "@/assets/photos/railyard.jpg";
import silos from "@/assets/photos/silos.jpg";
import deliberation from "@/assets/photos/deliberation.jpg";
import horizon from "@/assets/photos/horizon.jpg";
import port from "@/assets/photos/port.jpg";
import papers from "@/assets/photos/papers.jpg";
import site from "@/assets/photos/site.jpg";
import ledger from "@/assets/photos/ledger.jpg";
import weld from "@/assets/photos/weld.jpg";
import pen from "@/assets/photos/pen.jpg";
import servers from "@/assets/photos/servers.jpg";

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
  interchange: {
    src: interchange,
    alt: "A motorway interchange beside the water, from above",
  },
  railyard: {
    src: railyard,
    alt: "Railway lines running towards a power station at night",
  },
  silos: {
    src: silos,
    alt: "Storage tanks and pipework at a processing plant",
  },
  deliberation: {
    src: deliberation,
    alt: "Three people talking by a window above a city",
  },
  horizon: { src: horizon, alt: "Three cargo ships on the horizon" },
  port: { src: port, alt: "Shipping containers stacked at a port, from above" },
  papers: { src: papers, alt: "Two people pointing at a clause in a document" },
  site: {
    src: site,
    alt: "A building under construction beneath tower cranes",
  },
  ledger: { src: ledger, alt: "Hands making a note in a ring-bound ledger" },
  weld: { src: weld, alt: "Sparks from a welder joining steel" },
  pen: { src: pen, alt: "A pen above the signature line of an agreement" },
  servers: { src: servers, alt: "A row of server cabinets" },
} as const;

export type PhotoKey = keyof typeof photos;
