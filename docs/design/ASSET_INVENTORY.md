# Asset inventory

## Brand

`public/brand`: logo, reversed logo and mark, taken from the client's artwork and
unchanged. `share.jpg` is the link preview, showing the homepage photograph. It stays
JPEG because some apps that show link previews do not accept WebP.

## Photographs

Every photograph is WebP, in `src/assets/photos`, and is served through `next/image`.
`src/content/photos.ts` is the only place that names the files: it gives each one a
business name, alt text and the focal point used when a frame crops it. Which page uses
which photograph is in `IMAGERY_AUDIT.md`.

All are stock. None shows a GlobalARM office, project, client or member of staff, and no
text may suggest it does. Each was cropped and given one light ocean tone.

| File (`.webp`)                                    | Photographer                      | Source                                                                                                                    | Licence       |
| ------------------------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------- |
| `hero/corporate-finance-discussion`               | Direct Media                      | stocksnap.io/photo/business-office-IHBPBLYUFE                                                                             | CC0           |
| `leadership/temporary-placeholder-executive`      | Burst                             | stocksnap.io/photo/businessman-thinking-TGG4JHNHB8                                                                        | CC0           |
| `pillars/corporate-funding-review`                | Matthew Henry                     | burst.shopify.com/photos/reading-charts-at-business-meeting                                                               | Burst         |
| `pillars/international-finance-discussion`        | Charles Forerunner                | stocksnap.io/photo/office-work-HZCASACP3N                                                                                 | CC0           |
| `pillars/transaction-document-review`             | rawpixel                          | rawpixel.com/image/5962416                                                                                                | CC0           |
| `pillars/financial-records-examination`           | Sarah Pflug                       | burst.shopify.com/photos/paperwork-filing                                                                                 | Burst         |
| `pillars/financial-planning-session`              | Sarah Pflug                       | burst.shopify.com/photos/team-sales-business-meeting                                                                      | Burst         |
| `services/loan-syndication-proposal-meeting`      | Matthew Henry                     | burst.shopify.com/photos/office-team-business-meeting                                                                     | Burst         |
| `services/debt-restructuring-review`              | Direct Media                      | stocksnap.io/photo/business-people-H6PSN9BPGZ                                                                             | CC0           |
| `services/external-commercial-borrowing-port`     | Chuttersnap                       | stocksnap.io/photo/container-van-PYJKVJ1ST1                                                                               | CC0           |
| `services/convertible-bonds-market-analysis`      | Negative Space                    | stocksnap.io/photo/stockmarket-charts-G3YOGRBLF3                                                                          | CC0           |
| `services/fema-compliance-documentation`          | rawpixel                          | rawpixel.com/image/5917619                                                                                                | CC0           |
| `services/global-expansion-airport-travellers`    | Matt Moloney                      | stocksnap.io/photo/airport-terminal-4LNIPV0W8H                                                                            | CC0           |
| `services/mergers-acquisitions-agreement-signing` | rawpixel                          | rawpixel.com/image/5942999                                                                                                | CC0           |
| `services/due-diligence-figures-check`            | Shopify Partners                  | burst.shopify.com/photos/finances-and-budget                                                                              | Burst         |
| `services/business-valuation-charts`              | khunkorn laowisit                 | stocksnap.io/photo/data-chart-2O0IOI1DA8                                                                                  | CC0           |
| `services/forensic-audit-document-examination`    | João Silas                        | stocksnap.io/photo/writing-book-NO25KUN6AI                                                                                | CC0           |
| `services/corporate-intelligence-research`        | Matthew Henry                     | burst.shopify.com/photos/man-pointing-at-laptop-screen-analytics                                                          | Burst         |
| `services/dispute-advisory-negotiation`           | Direct Media                      | stocksnap.io/photo/business-meeting-Z1ZIMB54UM                                                                            | CC0           |
| `services/virtual-cfo-working-session`            | Matthew Henry                     | burst.shopify.com/photos/business-women-working                                                                           | Burst         |
| `services/gst-invoice-review`                     | Shopify Partners                  | burst.shopify.com/photos/bills-and-bill-payment                                                                           | Burst         |
| `services/manufacturing-site-assessment`          | Shopify Partners                  | burst.shopify.com/photos/construction-site-plans                                                                          | CC0           |
| `industries/transport-infrastructure`             | Steven Lewis                      | unsplash.com/photos/dmHnXJ-5ilQ                                                                                           | Unsplash      |
| `industries/engineering-drawing-review`           | Shopify Partners                  | burst.shopify.com/photos/hands-on-blueprints                                                                              | CC0           |
| `industries/dairy-processing-vat`                 | New Brunswick / Nouveau-Brunswick | commons.wikimedia.org/wiki/File:Investment\_in\_cheese\_factory\_Investissement\_dans\_une\_fromagerie\_(33739088880).jpg | Public domain |
| `industries/lender-credit-team`                   | Matthew Henry                     | burst.shopify.com/photos/tech-group-meeting-flatlay                                                                       | Burst         |
| `industries/software-founders`                    | Sarah Pflug                       | burst.shopify.com/photos/programmers-reviewing-code-on-computer                                                           | Burst         |
| `company/corporate-boardroom`                     | Benjamin Child                    | stocksnap.io/photo/office-work-FSU5SG0X4U                                                                                 | CC0           |
| `company/adviser-weighing-a-decision`             | Direct Media                      | stocksnap.io/photo/business-man-LLINRLUPA4                                                                                | CC0           |

- **CC0** and **public domain**: free for commercial use, no credit needed.
- **Burst**: [free for commercial use](https://www.shopify.com/stock-photos/licenses/shopify-some-rights-reserved)
  without credit. The photographs may not be sold or offered as a photo library.
- **Unsplash**: [free for commercial use](https://unsplash.com/license) without credit.

These licences cover the photograph. They do not promise that the people shown agreed to
endorse a company, so never place a name, title or quotation beside them.

The three rawpixel files are 1024 px wide. Use them at up to about 700 px. The pillar one
also fills the wide header on its own page, where a larger one would be sharper.

### Leadership portrait

`leadership/temporary-placeholder-executive` is a stock photograph of someone else. The
page says so under the picture, and that label must stay while it is used. Setting
`portrait` in `src/content/leadership.ts` replaces the picture and removes the label on
every page. Then delete the stock file.

### Adding a photograph

Crop it, export WebP at quality 82 and up to 2000 px wide, name it after the business
subject, add it to `photos.ts` and record it above. `npm test` fails on other formats,
unused files and a service photograph used twice.

The arrow window in the hero is a clip shape in code
(`src/components/ui/arrow-shape.tsx`), not an image.

## Map

`src/content/coastline.ts` is simplified from Natural Earth 1:50m, which is public
domain. It shows coastlines only, with no political borders.

## Not used

The client's stock images. Two carry Adobe Stock or Freepik watermarks and no
licences were supplied.
