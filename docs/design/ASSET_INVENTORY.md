# Asset inventory

## Brand

`public/brand`: logo, reversed logo and mark, taken from the client's artwork and
unchanged. `share.jpg` is the link preview, made from the homepage.

## Photographs

In `src/assets/photos`, served through `next/image`. Each was cropped and given one
ocean tone so they read as a set. All are stock. Those in the
first table come from Unsplash through Lorem Picsum. The
[Unsplash licence](https://unsplash.com/license) allows free commercial use without
credit. We keep the credits here. None is presented as a
GlobalARM office, project, person or client.

| File               | Photographer        | Source                          |
| ------------------ | ------------------- | ------------------------------- |
| `arch.jpg`         | Matthew Wiebe       | unsplash.com/photos/HeVd38MWnw4 |
| `ascent.jpg`       | Mike Wilson         | unsplash.com/photos/rM7B4DheQc0 |
| `bridge.jpg`       | Liane Metzler       | unsplash.com/photos/c5uShPcKLAE |
| `canyon.jpg`       | Matthew Wiebe       | unsplash.com/photos/VviFtDJakYk |
| `concourse.jpg`    | Erez Attias         | unsplash.com/photos/KqVHRmHVwwM |
| `crossing.jpg`     | Anthony DELANOIX    | unsplash.com/photos/b5POxb2aL9o |
| `gable.jpg`        | Samuel Zeller       | unsplash.com/photos/WlD3vixTVUg |
| `hall.jpg`         | Sylwia Bartyzel     | unsplash.com/photos/sfO5mHyObtM |
| `lattice.jpg`      | Mika Ruusunen       | unsplash.com/photos/ypVM8PnygUo |
| `night.jpg`        | Padurariu Alexandru | unsplash.com/photos/ZKBQmgMyf8s |
| `ribs.jpg`         | Patrik Göthe        | unsplash.com/photos/xiTFENI0dMY |
| `rotunda.jpg`      | Drew Patrick Miller | unsplash.com/photos/VLT62-JzddA |
| `sails.jpg`        | Samuel Zeller       | unsplash.com/photos/j0g8taxHZa0 |
| `span.jpg`         | Calvin Chin         | unsplash.com/photos/LH9u2Us4T7A |
| `spiral.jpg`       | Len dela Cruz       | unsplash.com/photos/ScEKf8u7y-c |
| `terraces.jpg`     | Julien Moreau       | unsplash.com/photos/688Fna1pwOQ |
| `deliberation.jpg` | Charles Forerunner  | unsplash.com/photos/3fPXt37X6UQ |
| `horizon.jpg`      | John Maravelakis    | unsplash.com/photos/Vosp2wlY3Bs |
| `interchange.jpg`  | Steven Lewis        | unsplash.com/photos/dmHnXJ-5ilQ |
| `railyard.jpg`     | Martin Wessely      | unsplash.com/photos/LQiXb7dA4Dk |
| `silos.jpg`        | André Robillard     | unsplash.com/photos/IUwLkxL49co |
| `tower.jpg`        | Mihail Ribkin       | unsplash.com/photos/VjmlDjePHjE |

These are CC0 (public domain dedication) from rawpixel. They are 1024 px wide, so use
them at up to about 700 px, never full width.

| File          | Shows                                             | Source                     | Used for                   |
| ------------- | ------------------------------------------------- | -------------------------- | -------------------------- |
| `port.jpg`    | Containers                                        | rawpixel.com/image/3305642 | Overseas borrowing         |
| `site.jpg`    | Building under cranes                             | rawpixel.com/image/5969886 | Loan syndication           |
| `weld.jpg`    | Welding sparks                                    | rawpixel.com/image/5907752 | Engineering, manufacturing |
| `papers.jpg`  | Hands over a contract                             | rawpixel.com/image/5962416 | Transactions               |
| `pen.jpg`     | Signature line                                    | rawpixel.com/image/5905199 | Mergers, why GlobalARM     |
| `ledger.jpg`  | Notes in a ledger                                 | rawpixel.com/image/5917619 | Strategic finance          |
| `servers.jpg` | Server cabinets, cropped to remove a maker's name | rawpixel.com/image/6042704 | Software                   |

`portrait-placeholder.jpg` stands in for the leadership portrait, and is labelled as a
placeholder. By Thong Vo, unsplash.com/photos/g28MgVK85bQ, Unsplash licence. It shows no
face. Setting `portrait` in `src/content/leadership.ts` replaces it.

`silos.jpg` is cropped to remove a company name. New photographs were resized, toned and
saved as progressive JPEG. Next.js then serves each screen a smaller modern format.

The arrow window in the hero is a clip shape in code
(`src/components/ui/arrow-shape.tsx`), not an image.

## Map

`src/content/coastline.ts` is simplified from Natural Earth 1:50m, which is public
domain. It shows coastlines only, with no political borders.

## Not used

The client's stock images. Two carry Adobe Stock or Freepik watermarks and no
licences were supplied.
