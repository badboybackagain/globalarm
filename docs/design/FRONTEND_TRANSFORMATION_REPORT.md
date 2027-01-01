# Frontend transformation: Phase 01A

Measured on 1 January 2027 against commit `dc20034`, on one Windows computer.

## What was wrong, and what changed

| Problem                                      | Change                                                                                             |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Headings did not name the service            | Every service and area page is headed by its name. The creative line is a tagline                  |
| Too much scrolling                           | Section space cut by about a third, and sections carry more                                        |
| Service pages looked alike                   | Five families with their own surfaces and order, and 15 different diagrams                         |
| Mostly architecture photographs              | 12 added: trade, transport, construction, industry, desk work                                      |
| Capabilities under-explained                 | Deliverables, industry uses and a diagram on each service page                                     |
| Headlines waited for animation               | Headings never animate. The hero opens in CSS around finished text                                 |
| Weak differentiation and lead generation     | "Why GlobalARM" comparison, a first step for each objective, sector enquiries, "what happens next" |
| Drafts were public on hosts without settings | Hidden unless `SHOW_REVIEW_CONTENT=true`, and always in production                                 |

## Page height (px)

"Before" had drafts switched on, so its homepage also held testimonials and articles.
The like-for-like homepage, with drafts on, is now 10,718 and 15,793.

| Page             | Before, 1440 / 390          | After, 1440 / 390           |
| ---------------- | --------------------------- | --------------------------- |
| Home             | 12,499 / 15,663             | 8,232 / 11,883              |
| About            | 5,376 / 6,501               | 4,727 / 7,616               |
| Industries       | 5,653 / 7,116               | 5,886 / 9,470               |
| Services         | 3,699 / 5,277 (closed rows) | 5,061 / 7,930 (all visible) |
| Loan syndication | 6,316 / 8,630               | 6,173 / 9,604               |
| Valuation        | 6,578 / 8,389               | 5,914 / 9,356               |

Inner pages are longer on phones because they hold more.

## Checks

| Check                                              | Result                                                                                 |
| -------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Accessibility (axe, WCAG 2.2 AA and best practice) | No violations: 28 pages at two sizes, with motion on                                   |
| Sideways overflow                                  | None: 10 pages at 11 sizes, 320 to 1920 px, both orientations                          |
| Layout shift while scrolling                       | 0 on 4 pages at two sizes                                                              |
| Lighthouse, mobile home, three runs                | Performance 90, 96, 90. Largest paint 2.9 s, 1.7 s, 1.7 s. Blocking time 230 to 390 ms |
| Lighthouse, mobile service page                    | Performance 86. Largest paint 2.4 s. Blocking time 490 ms                              |
| Lighthouse, desktop home                           | Performance 100. Largest paint 0.5 s                                                   |
| Lighthouse accessibility and best practices        | 100 and 100                                                                            |
| Lighthouse SEO                                     | 69, because the site asks not to be indexed                                            |

These are laboratory figures from one machine. INP needs real visitors and was not
measured.

## Found and fixed along the way

- Without JavaScript, the expertise section stayed hidden. React had streamed it.
- Two contrast values just under 4.5:1 on deep teal, and one overflow at 768 px.
- SplitText added a label that a paragraph may not have.

## Kept

Routes, `?service=` links, the enquiry preview that sends nothing, noindex, Satoshi, the
logo, and the navigation. Prisma, Enhance scripts, GitHub Actions, dependencies and the
Next.js configuration have no changes. All builds ran with no environment file.

## Limits

- No portrait, case studies or published testimonials: none has been supplied or cleared.
- Seven photographs are 1024 px wide and should be replaced by larger ones in time.
- Not tested on physical phones, in Safari or Firefox, or with a screen reader.
- Unapproved text is absent from the site, but still readable in the source of this
  public repository.
