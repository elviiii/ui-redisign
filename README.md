# museums.or.ke — redesign prototype

A fast, self-contained redesign of the **National Museums of Kenya** website.
`museum.or.ke` currently shows a suspended-hosting page, so this prototype is
built against the live site at **museums.or.ke** and can be opened locally with
no build step.

## What changed

### 1. Header and page titles no longer collide
- The header is `position: sticky` but stays in normal document flow, so page
  content always starts below it.
- A single `--header-h` token (84px desktop / 70px mobile) drives the header
  height, `scroll-padding-top` and the sticky in-page sub-navigation.
- Inner pages get their own `.page-hero` with breadcrumbs, a generous top gap
  and `scroll-padding-top: calc(--header-h + 72px)` so anchor jumps are not
  hidden behind the sticky bars.
- Sticky header height is measured and re-published to `--header-h` by
  `main.js`, so the offset stays correct if the header wraps.

### 2. Less empty space, stronger structure
- 1240px content container, tighter vertical rhythm, no full-height empty
  sections.
- An asymmetric **bento grid** replaces the old uniform card list.
- A quick-links strip sits directly under the hero (visit / what's on /
  museums / tickets).
- Section headings and descriptions sit side by side instead of stacking.
- Full-bleed stats and visit bands break up the page and remove dead space.

### 3. A heritage palette and proper typography
"The Archive" design system:

| Role | Token | Value |
| --- | --- | --- |
| Deep forest (brand) | `--green-900` | `#0b2a20` |
| Forest | `--green-700` | `#143d2e` |
| Terracotta accent | `--clay` | `#b4472a` |
| Ochre accent | `--ochre` | `#d8a244` |
| Sand | `--sand` | `#f1e7d3` |
| Paper / cream | `--paper` | `#fbf7ee` |
| Ink | `--ink` | `#19150f` |

- Display type: **Fraunces** (variable serif, used for headlines and numerals).
- Body type: **Instrument Sans**.
- Both load from Google Fonts with a system-font fallback stack.
- Subtle paper grain, ochre rules and a geometric `pattern.svg` motif replace
  the flat default look.

### 4. Real content, real links
- Content follows the actual NMK site: the full museum and site register, 8 UNESCO World
  Heritage properties, the Turkana Boy, Fort Jesus, Lamu, Gede, Thimlich
  Ohinga, Koobi Fora, Karen Blixen and the Nairobi National Museum.
- Ticketing points to `nmk.ecitizen.go.ke`. Every museum, World Heritage,
  Discover, research, event and story page is local; only downloadable documents
  (PDF, XLS, DOCX), tender downloads and the eCitizen portal open externally.
- Photography is downloaded into `assets/img/` so the prototype works offline.
- The homepage museum card links to a working inner page,
  `nairobi-national-museum.html`, which demonstrates the fixed page-title /
  sticky-nav treatment, in-page scroll-spy, visit sidebar and map.

### 5. Accessibility and interaction
- Skip link, landmark regions, one `h1` per page, labelled images and SVGs.
- Mobile off-canvas menu: focus trap, Escape to close, focus restored to the
  toggle, background scroll locked.
- Search is a live client-side index of all 86 pages, so it never leaves the
  prototype for the old WordPress theme.
- The museums index has keyboard-friendly region filters with a live result
  count.
- The contact form composes an email in the visitor's mail app instead of
  pretending to submit to a server.
- `prefers-reduced-motion` disables reveal animations and smooth scrolling.
- Lighthouse (local server): **100 accessibility**, **100 best practices** and
  **100 SEO** across the page families tested (homepage, museum, World Heritage,
  event, research, board, story and library pages).

### 6. Main navigation landing pages
The primary nav now resolves to real, self-contained pages instead of
homepage anchors:

| Page | What it holds |
| --- | --- |
| `museums.html` | Iconic six, the full 30-entry museum/site register with region filters, and the eight UNESCO World Heritage sites |
| `whats-on.html` | Featured market event, evening talks and encounters, news and notices |
| `plan-your-visit.html` | Opening hours, the complete 2026 admission-rate tables, directions, groups and schools |
| `discover.html` | Art, education, research, publications, venue hire and filming links in one hub |
| `about.html` | Mandate, mission and vision, history, and leadership/structure links |
| `contact.html` | Headquarters, ticket desk, PR, complaints, DG, switchboard, map and email-draft form |

The 2026 rates are transcribed from NMK's “Revision of Heritage Facilities
Admission Fees” notice (Legal Notice No. 79 of 2025), including the separate
table of fees that remain unchanged. Copy for the other pages follows the live
museums.or.ke pages; dynamic WordPress loops were resolved into static lists.

## Page map

86 static pages, all reachable from the header, footer or an index page.

### Core (7)

`index.html` · `museums.html` · `whats-on.html` · `plan-your-visit.html` ·
`discover.html` · `about.html` · `contact.html`

### Museums and sites (31)

`nairobi-national-museum.html` (hand-written detail template) ·
`nairobi-gallery.html` · `nairobi-snake-park-and-aquarium.html` ·
`national-art-gallery-of-kenya.html` · `karen-blixen.html` ·
`fort-jesus-museum.html` · `lamu-museum.html` · `gede-museum.html` ·
`malindi-museum.html` · `malindi-cultural-complex.html` · `jumba-la-mtwana.html` ·
`siyu-fort.html` · `takwa.html` · `mnarani.html` · `hyrax-hill-museum.html` ·
`kariandusi-museum.html` · `olorgesailie.html` · `thimlich-ohinga.html` ·
`koobi-fora.html` · `lomekwi.html` · `natodomeri.html` · `songhor.html` ·
`turkana.html` · `kabarnet-museum.html` · `kapenguria-museum.html` ·
`kenyatta-house-lodwar.html` · `kenyatta-house-maralal.html` · `nyeri-museum.html` ·
`meru-museum.html` · `rabai-museum.html` · `tambach-museum.html`

### World Heritage (8)

`site-fort-jesus.html` · `site-lamu-old-town.html` · `site-kaya-forests.html` ·
`site-thimlich-ohinga.html` · `site-gedi.html` · `site-kenya-lake-system.html` ·
`site-lake-turkana.html` · `site-mount-kenya.html`

### Discover and Resource Centre (13)

`education.html` · `research.html` · `research-directorate.html` ·
`venue-hire.html` · `filming.html` · `publications.html` · `careers.html` ·
`tenders.html` · `heritage-training.html` · `photo-gallery.html` ·
`resource-centre.html` · `library.html` · `archives.html`

### Research (10)

`botany-department.html` · `zoology-department.html` ·
`earth-science-department.html` · `cultural-anthropology.html` ·
`centre-for-biodiversity.html` · `research-permits.html` ·
`project-kaya-kauma.html` · `project-lepidoptera.html` · `project-much.html` ·
`turkana-checklist.html`

### Events and stories (12)

`event-directory.html` · `event-pop-up-market.html` ·
`event-night-at-the-museum.html` · `event-turkana-boy.html` ·
`event-curators-meeting.html` · `event-janam.html` · `event-fee-revision.html` ·
`event-customer-survey.html` · `story-turkana-boy.html` ·
`story-unesco-sites.html` · `story-cancer-palliative-garden.html` ·
`story-nairobi-on-a-budget.html`

### About, governance and Malindi sub-sites (5)

`board-members.html` · `organisational-structure.html` ·
`house-of-columns.html` · `portuguese-chapel.html` · `vasco-da-gama-pillar.html`

### Content notes

- `turkana.html` has no source copy beyond the museum register entry, so it uses
  the standard register summary and visit card rather than invented text.
- `national-art-gallery-of-kenya.html` and `organisational-structure.html` rely
  on images (a VC carousel and an organogram) in the source; both show the
  available image plus a short, factual register summary.
- The plant checklist page on the live site says “Content coming soon”, so
  `discover.html` shows a muted “coming soon” label instead of linking out.
- Downloadable documents (publications, tender packs, job adverts, policy PDFs)
  remain linked to their original `museums.or.ke` URLs; everything navigational
  is local.

### Supporting files

```
assets/css/styles.css   Design tokens, layout and responsive rules
assets/js/search-index.js  Titles, descriptions and headings for local search
assets/js/main.js       Header state, mobile nav, local search, reveals,
                        scroll spy, filters and email-draft form
assets/img/             Photography, logo, posters, gallery and pattern.svg
robots.txt              For deployment
```

## Preview

Open `index.html` directly in a browser. For a more realistic test (and to let
the map embed load) serve the folder:

```powershell
python -m http.server 8000
# then visit http://localhost:8000
```

The Google Maps iframe needs a network connection; everything else works
offline.

## Porting to WordPress

The prototype is plain HTML/CSS/JS so it can be lifted into the existing NMK
theme in stages.

1. **Tokens and type** — copy the `:root` block from `styles.css` into the
   theme stylesheet (or mirror it in `theme.json` under `settings.custom`).
   Enqueue Fraunces and Instrument Sans with `wp_enqueue_style` rather than the
   `<link>` tags in the prototype.
2. **Header** — move the utility bar, `header.site-header` and
   `.mobile-panel` markup into `header.php`. Replace the hard-coded nav with
   `wp_nav_menu()`; keep the same class names so the CSS applies unchanged.
   The mega-menu panels can be built with a custom walker or an ACF options
   field for the three link groups.
3. **Museum template** — create `single-museum.php` (or a page template) using
   the `page-hero` / `subnav` / `museum-grid` structure. Map hours, address,
   ticket link and map query to custom fields so editors are not editing HTML.
4. **Landing pages** — build page templates for the museums index, What's On,
   Plan your visit, Discover, About and Contact. The museums register can be a
   custom post-type loop grouped by region; keep the `data-region` and
   `data-filter` attributes so the filter script continues to work. Rates should
   come from a repeater field or a small table block, not hard-coded HTML.
5. **Front page** — rebuild the hero, quick links, bento and stats as blocks or
   template parts. The bento layout only needs the existing card classes; the
   wide/tall modifiers are content choices, not hard-coded positions.
6. **Sub-navigation** — generate the `.subnav` links from the page's section
   anchors so the scroll-spy in `main.js` keeps working.
7. **Assets** — enqueue `styles.css` and `main.js` through
   `wp_enqueue_style` / `wp_enqueue_script`, and move images into the media
   library (or keep them as theme assets if they are design elements).
8. **QA** — the prototype was checked at 1440px, 1024px and 390px with no
   horizontal overflow; retest the WordPress header at those widths because
   menu markup and admin-bar offsets differ.
