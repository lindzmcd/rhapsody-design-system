---
name: brand-design-system-2026
description: "The Rhapsody visual design system — the 2026 code-based brand identity (Rhapsody Brand VisID Guide, September 2026). Load this whenever you DESIGN or PRODUCE a visual Rhapsody asset: web/landing pages, HTML mockups, heroes, email templates and signatures, social graphics, display/banner ads, slide/PowerPoint visuals, letters and everyday Word documents (on the office letterhead), white papers, release notes, security advisories and other technical documents (including Word templates), charts and data viz, icons, or any layout that must look on-brand. Also load when applying Rhapsody colors, typography, the logo, the dots device, the Aurora light device (glow), portrait treatments, or component styling, and when someone says 'make this on-brand,' 'use the design system,' 'use Rhapsody colors/fonts,' 'brand this layout,' 'build a landing page,' 'design an ad,' or wants to sync the design system in Claude Design (design-sync). This governs VISUAL output; for voice, copywriting, and product-naming/trademark rules use rhapsody-brand alongside it. When in doubt on anything visual and Rhapsody, use this skill."
---

# Rhapsody Brand Design System 2026

The visual identity of Rhapsody, in code. This is the design half of the brand: color, type,
logo, graphic devices, components, and layout patterns. It is the September 2026 standard of the
*Rhapsody Brand VisID Guide*.

**Company name is always "Rhapsody" — never "Rhapsody Health."**

## REQUIRED: the all-white logo on every dark background

This is a requirement, not a preference, in every format: web pages, document and report
headers and footers, slides, social graphics, email, ads, letters, and anything else.

- **Navy, Aurora Glow over navy, Rhapsody Blue, a dark photo, or any other dark background: the
  all-white logo** (`assets/logo-on-dark.svg` or `.png`) and the all-white R monogram
  (`assets/monogram-on-dark.svg` or `.png`). Every size, every time.
- **White or light backgrounds: the full-color logo** (`assets/logo-on-light.svg` or `.png`: navy
  bar, blue wordmark) or one-color navy (`assets/logo-one-color-navy.png`).
- **Never** put the full-color logo, or any version with a blue wordmark, on a dark background.
  Its navy bar disappears and the blue letters lose contrast. A navy header band with a blue
  wordmark is the most common mistake: it is always wrong.
- **In HTML,** give every dark band a ground class (`.ground-navy`, `.ground-blue`,
  `.ground-aurora`, or `data-ground="dark"`). The tokens.css rules then turn any Rhapsody logo
  inside it white automatically. Still pick the white file yourself; the CSS is a safety net.
- **Before you deliver, check every logo:** find each one, look at what is directly behind it, and
  use the all-white logo wherever that background is dark. Check the header and footer on every
  page of a document or deck, not just the first.

## What this skill is, and how it relates to `rhapsody-brand`

- **This skill (`brand-design-system-2026`)** governs how Rhapsody **looks** — anything you design
  or lay out. Reach for it whenever pixels are involved.
- **`rhapsody-brand`** governs how Rhapsody **reads** — voice, messaging, positioning, and the
  **Rhapsody Axon™ product-naming and trademark rules**. Load it alongside this one for any asset
  that also carries copy (which is nearly all of them). The trademark rules there are mandatory in
  every asset; do not restate or override them here — follow them.

When both are loaded, this skill wins on visual decisions (color, type, logo, devices, layout) and
`rhapsody-brand` wins on words. They do not conflict; they cover different surfaces.

## Source of truth: the code-based design system

The canonical system is a git repository that syncs to a **Claude Design** project so each file
appears as a component card. When working inside that repo (`rhapsody-design-system`), the repo
files are the source of truth and override anything below if they ever drift:

```
tokens.css            Design tokens (color, type) + reusable classes + logo image classes
assets/               Tightly-cropped logo/monogram rasters the cards reference inline
brand/                Full downloadable logo package (SVG + EPS vectors, 300/72 dpi PNG/JPG)
components/           One HTML preview per component/pattern — each becomes a card in Claude Design
templates/            Claude Design canvas templates and Word templates (letterhead, technical documents)
deliverables/         Shareable, self-contained outputs (brand guideline HTML/PDF, signature package)
```

`assets/tokens.css` is bundled with this skill as a portable copy of the tokens. When you build a
standalone on-brand HTML asset, either link the repo's `tokens.css` (if you're in the repo) or copy
the `:root` variables from `assets/tokens.css` into your file. Logo art is bundled in `assets/`.

**A full component-by-component catalog lives in `references/components.md`.** Read it when you need
the exact treatment for a specific component or pattern (email, social, hero, tables, quotes, etc.).

**Website work: also read `../../../references/web-style.md`** (repo root `references/web-style.md`)
— the record of web usage patterns decided for the October 2026 Solutions redesign: page template
anatomy, hero tiers and the trust ticker, the clickable-affordance rule, the product-media showcase
pattern, FAQ placement, the CTA dot field, SEO working practice, and web claims guardrails. Follow
it for any rhapsody.health page so patterns stay consistent.

## The design system in Claude

Claude Design moved into Claude. The team's design system is now the Claude design system
**"Rhapsody Design System - Master"** (claude.ai/artifact/HZExMiNnfussfoDeDHnMB2), shared with the
org. The standalone claude.ai/design project is read-only and closes December 14, 2026, so
`/design-sync` no longer updates anything the team uses.

- The repo stays the master copy. To update the Claude design system, edit the repo, then ask Claude
  to update it; Claude publishes the changed files to it with the Artifact tool.
- Each card becomes `project/components/<Name>/preview.html` (the card HTML with paths rewritten to
  `../../tokens.css`, `../bundle.css` and `../../assets/`) plus a written guideline at
  `project/components/<Name>/README.md`. Tokens live in `project/tokens.json` (compiled to
  `project/tokens.css`); the card classes in `project/components/bundle.css`.
- The Claude design system has no template gallery. Templates sit under `project/templates/` as files
  that Claude uses when asked.
- See `.design-sync/NOTES.md` (2026-11-03) for the card-to-folder map and what was removed.

---

## 1. Color

Tokens (from `tokens.css` — these exact hex values are the standard):

| Token | Hex | Tier | Role |
|---|---|---|---|
| `--blue` | `#1A81F4` | Primary | Rhapsody Blue — the dominant brand color: panels, CTAs, links, brand moments |
| `--navy` | `#0B2C47` | Primary | Rhapsody Navy — page/section grounds, dark headers, the only ground for light devices |
| `--lblue` | `#B4D8FF` | Secondary | Light blue — the text accent on navy (two-tone highlight, stat numerals) |
| `--teal` | `#23C5BF` | Secondary | Teal — separator seam, "automate" pathway, one optional accent |
| `--purple` | `#7340E4` | Tertiary | Accent only |
| `--orange` | `#FA7E2E` | Tertiary | Accent only |
| `--black` | `#050F19` | Neutral | Text/ink |
| `--dgray` | `#7E858C` | Neutral | Secondary text, captions |
| `--lgray` | `#D9DFE6` | Neutral | Hairlines, borders |
| `--grayblue` | `#E8EDF2` | Neutral | Section background fill |
| `--tile` | `#E9EDF2` | Neutral | Icon-tile background (FY27 icon library) |

**Print color.** HEX/RGB are for digital. For **print**, Rhapsody Blue is **CMYK 100 50 0 0** — set the
swatch explicitly (`C100 M50 Y0 K0`); don't let the layout program auto-convert the hex, which comes
out muddy. Full print palette (CMYK C,M,Y,K / closest Pantone C, both to be verified):

| Color | HEX | CMYK | Pantone |
|---|---|---|---|
| Rhapsody Blue | #1A81F4 | 100, 50, 0, 0 | 2727 C |
| Rhapsody Navy | #0B2C47 | 100, 83, 43, 49 | 7463 C |
| Light blue | #B4D8FF | 28, 11, 0, 0 | 2717 C |
| Teal | #23C5BF | 99, 14, 33, 0 | 3262 C |
| Purple | #7340E4 | 71, 81, 0, 0 | 2665 C |
| Orange | #FA7E2E | 0, 61, 87, 0 | 1575 C |
| Black | #050F19 | 84, 73, 60, 79 | Black 6 C |
| Dark gray | #7E858C | 53, 42, 38, 5 | 430 C |
| Light gray | #D9DFE6 | 13, 9, 6, 0 | 649 C |
| Gray-blue | #E8EDF2 | 7, 4, 2, 0 | 656 C |
| White | #FFFFFF | 0, 0, 0, 0 | none (paper) |

These are starting points. **Test them per project for every print piece: wait for a proof of the
job being printed, then adjust the values slightly as needed.** Coated vs uncoated stock, paper color,
the printer, and matte or gloss coatings all change how the same CMYK values look, as does the size of
the piece (large color fields vs small type), so small per-project adjustments are normal. When you
prepare print files, say so in the handoff: the values are a starting point pending the printer's proof.
Check Pantone references against a physical Pantone guide before production.

**Default palette hierarchy.** Most layouts should be **White or Navy + Rhapsody Blue**, with **one**
optional secondary accent (Light Blue or Teal) only when needed. **No more than three brand colors
per layout**, and reaching three is not a goal.

**Tertiary colors are restricted.** Purple and Orange are reserved for controlled accents,
exceptional emphasis, and **data visualization**. Never use either as a general section color,
headline color, CTA color, background theme, pathway color, or decorative fill. They do **not** count
as a freely available third color — use them only where a rule explicitly authorizes them (e.g. the
multicolor fluid dot pattern, chart series).

**No custom gradients.** Flat brand colors only. Two sanctioned exceptions, no others: the Aurora
glow (Section 5, approved masters; also the web hero background), and a navy scrim
graded across the type side of a photo for legibility.

**Functional (status) colors** — UI state only (status tags, validation, pass/fail), never decoration:
success `#157A4B` (white text), warning `#FA7E2E` (navy text), error `#C0392B` (white text) — all ≥4.5:1; always with a text label.

**Text color**
- Navy (`--navy`) or black ink on white/light grounds; Rhapsody Blue for links and small emphasis.
- White on navy or Rhapsody Blue grounds. **Never set text on teal, purple, or orange grounds.**
- Two-tone headline: one phrase in **light blue on navy**, **Rhapsody Blue on white** (matches the
  website). Navy or white grounds only — never on a Rhapsody Blue ground (set those in one color).

**Accessibility & pairings**
- Maintain readable contrast; favor the approved pairings (white on navy/blue, navy on white/gray-blue).
- **Do not set text on teal.** Even though black on teal passes contrast, it isn't visually right —
  omit it. (This supersedes any older "text on teal" allowance.)
- **Teal is immutable (Oct 2026).** One teal, `#23C5BF` — never darken, tint, or theme-convert it to
  pass a contrast check; a "fixed" teal is an off-brand color. Teal reads 6.7:1 on navy (passes at any
  size) and 2.1:1 on white (fails at any size), so the ground decides the role: **teal type (eyebrows,
  labels, actionlinks, small icons) sits on navy only.** On white or gray-blue, teal never sets type —
  the automation cue is an accent (the module accent line, the teal seam, or the **teal tick**: a
  16×3px teal bar before a navy mono label), links stay Rhapsody Blue, and meaningful teal graphics
  get direct navy labels. If a teal application fails contrast, change the ground or the role — never
  the hex. The teal-filled pill is retired (its label sat on teal).
- On navy, text is **white with light-blue accents at every size** (two-tone highlight, stat numerals, large quotes, labels). **Rhapsody Blue on navy is graphics only** — bars, blocks, big dots, the primary pill — never text.

**Color order** (one order, shared by charts and pathways):
Rhapsody Blue → Teal → Purple → Orange → Light blue → Navy; gray `#D9DFE6` for the remainder.
**Two-series charts: Rhapsody Blue + navy.** Add colors only as the data needs; charts and the dot
devices are exempt from the three-color rule.

**Color in composition** (indicative): neutral ground ~60%, Rhapsody Blue ~25%, secondary ~10%,
tertiary under 5% (most layouts none).

---

## 2. Typography

- **Poppins** for headlines and body — weights **300/400/500/600**. Body and most headings are
  **Regular (400)**; the hero/H1 steps up to **Medium (500)**. Fallback: Arial only if Poppins is
  unavailable. Never Calibri or Helvetica.
- **IBM Plex Mono** (`--mono`, 400/500) for **eyebrows** and technical annotations only — the small
  uppercase, letter-spaced label above a headline. It is an accent typeface, never body copy.

Type scale — the live website values, the same at every screen width (the `tokens.css` heading
sizes are documentation chrome, not this scale):

| Style | Spec |
|---|---|
| Hero / H1 | Poppins Medium (500), 48px / 60px line |
| Stat number | Poppins Medium (500), 40px; Rhapsody Blue on light, light blue on navy |
| H2 (section) | Poppins Regular (400), 24px / 30px |
| Card title | Poppins Medium (500), 20px / 30px |
| Body (P1) | Poppins Regular (400), 16px / 24px |
| Supporting (P2) | Poppins Regular (400), 14px / 21px |
| Caption | Poppins Regular (400), 12px minimum |
| Eyebrow | IBM Plex Mono Medium (500), 13px, uppercase, 0.17em tracking (hero eyebrow and group labels: Regular 14px) |
| Button | Poppins Medium (500), 15px in a 44px pill (compact: 14px, 40px) |

Floors (web): body 16px, supporting text 14px, captions and labels 12px, legal 11px only where
unavoidable. Copy caps: hero headline ≤40 characters, supporting line ≤110, quote ≤60, testimonial
≤120. Sentence case everywhere except the mono eyebrow and **social-graphic headlines, which are Title Case** (per the Express social templates). **No end period on headlines** (or
subheads, card titles, buttons, labels): one sentence, no period; two or more short sentences for
impact ("Integrate. Govern. Automate."), a period after each. Questions keep "?", "!" only for
confirmation moments, quotes keep their own punctuation, body copy punctuates normally.

Rules that matter:
- **Two-tone headline**: color one phrase — **light blue on navy, Rhapsody Blue on white**; the rest stays white (navy) or navy (white). Navy or white grounds only; one highlight per headline, used sparingly.
- **`strong` is Medium (500)**, not bold — emphasis stays quiet.
- **If content doesn't fit, change the copy — don't crush the type.** Never tighten tracking/leading
  or shrink below the minimums to force a fit. Rewrite shorter instead.
- Eyebrows are short and functional (e.g. `PLATFORM`, `CUSTOMER STORY`), set in mono.

---

## 3. Logo

Bundled art (in this skill's `assets/`, mirrored from the repo):

| File | Use on |
|---|---|
| `logo-on-light.svg` / `logo-on-light.png` | White and light backgrounds only: navy bar + blue wordmark (the full-color logo) |
| `logo-on-dark.svg` / `logo-on-dark.png` | **Navy, Aurora over navy, Rhapsody Blue, and every other dark background: the all-white logo, always** |
| `logo-one-color-navy.png` | One-color navy, on light backgrounds |
| `monogram-on-light.png` | The R monogram on light backgrounds; small spaces only (favicon, avatar, merch) |
| `monogram-on-dark.svg` / `monogram-on-dark.png` | The R monogram on navy, Aurora over navy, and Rhapsody Blue: always all white |

In HTML the repo also exposes these as background classes via `tokens.css`: `.logo-i` plus
`.logo-bb` (full color, light only), `.logo-blk` (one-color navy), `.logo-wht` (all white: navy, Aurora, Rhapsody Blue). Inside a dark ground class (`.ground-navy`, `.ground-blue`, `.ground-aurora`, `[data-ground="dark"]`) any logo turns white automatically. The blue wordmark + white line version is retired.

Rules:
- **Light ground → navy-bar + blue wordmark.** **Navy, Aurora glow over navy, or Rhapsody Blue → the
  all-white logo, at every size.** Never use a blue-wordmark version (including blue wordmark + white
  line) on navy or Aurora, and never the light-ground lockup on a dark ground or vice versa.
- Wordmark always reads **RHAPSODY** in all caps. Keep clear space equal to the "R" mark on all sides.
- Minimum size: 108px on screen / 1.5in in print. Monogram only when the full logo won't fit.
- **Never** recolor, stretch, rotate, add shadow/outline/effects, tilt, or lay content over the logo.
- **Rhapsody Axon mark** (the robot character; Rhapsody Axon™ only, not Teddie, not a graphic device):
  files in SharePoint _Asset Library > Logos > _Rhapsody Product Logos > Axon Mark
  (https://rhapsodyhealth.sharepoint.com/:f:/r/Shared%20Documents/Marketing/Private/Graphic%20Design/_Asset%20Library/Logos/_Rhapsody%20Product%20Logos/Axon%20Mark?d=w6067838a70a84fdc92e379cc22d366fb&csf=1&web=1&e=TUsDhm;
  PNG 1024px, JPG, SVG; 1024px PNGs in `assets/axon-mark/`). Versions: **full color** (`axon-mark-fullcolor`, primary, white/light
  grounds), **navy** (one color, light), **reversed** (`axon-mark-reversed`: light-blue cap, white face,
  navy eyes; navy/dark grounds), **white** (one color; dark grounds and Rhapsody Blue). Never the full-
  color mark on a dark ground; strong contrast always (switch versions if any part is hard to see);
  keep clear space incl. the antenna. Never recolor, stretch, rotate, add effects, crop/rearrange, place
  on busy/low-contrast grounds, or crowd with other logos/text. Animated states: idle, thinking, working, reading,
  success, offline — animated SVG for product/web (`axon-<state>.svg`, `axon-<state>-dark.svg` for dark
  grounds) and 1080px 30fps transparent PNG sequences for video; match the state to what the product is doing.
- **Axon Connected badge** (partner status mark for vendors with a live integration playbook in
  Rhapsody Axon™ Broadcast; files: SharePoint _Asset Library > Logos > _Rhapsody Product Logos > Axon
  Broadcast Badge (https://rhapsodyhealth.sharepoint.com/:f:/r/Shared%20Documents/Marketing/Private/Graphic%20Design/_Asset%20Library/Logos/_Rhapsody%20Product%20Logos/Axon%20Broadcast%20Badge?d=w467cadfea1db44d59df6bb7446e0000a&csf=1&web=1&e=tO3YOr); PNGs in `assets/axon-badge/`). It shows a published playbook only —
  never certification, validation, approval, endorsement, partnership, or guaranteed/fast integration.
  Five badges: Navy Circle and Blue Circle (light grounds), White Circle (gray/navy/blue), Blue Bar
  (light), White Bar (gray/navy/blue); circles for small spaces, bars for wide layouts. On photos or
  patterns, set it on a solid panel. Clear space = ¼ badge width (circle) or ¼ height (bar); minimum
  64px / 0.75in (circle), 160px / 1.5in (bar). Link it to the vendor's Directory playbook page, alt
  text "Axon Connected badge". Approved wording: "Our integration playbook is published in Rhapsody
  Axon™ Broadcast." / "Health systems can ask Axon how to connect with us." / "Find our playbook in
  the Directory." Never "Rhapsody certified/approved", "Validated by Axon", "guaranteed integration",
  "instant connection". The artwork reads "Axon Connected" exactly; it is a status mark, not a product
  name. No shadows, outlines, recoloring, tilting, distortion, cropping, animation, merging into a logo,
  or use after the playbook is unpublished. Placement: site footer/integrations page (Blue Bar, White
  Bar on dark), product sign-in (circles), RFPs (Blue Bar on white cover), email signature (Navy
  Circle 64px), dark slides (white versions).
- Product lockups follow the copy rule — the mark reads "Rhapsody Axon," never "Axon" alone (see
  `rhapsody-brand` for the full Axon™ trademark rules).

---

## 4. Corners & shape

- **Square the top, round the bottom.** For framing modules and content blocks, square the top two
  corners and round the bottom two (≈12px). "Engineered at the top, settled at the base." This is the
  default frame; keep it consistent across a page or deck.
- **One rounded-bottom container per page** (slide, document page, or screen), for the single
  element that should stand out (a key stat, quote, summary, or CTA). Fit the layout to the
  content instead of forcing containers: lists are plain bullets or numbered steps, never a stack
  of boxes; comparisons and specs go in tables; repeated items go in rows with hairlines or open
  columns.
- **Pills are for CTAs only.** Fully rounded pill shapes are reserved for buttons/CTAs — don't use
  pill framing for content cards, images, or panels.

---

## 5. Graphic devices

**Use exactly one graphic device per layout** — dots *or* a light device, never both, and never
stacked with heavy photography treatments.

**The library (Nov 2026):** every device is a verbatim master in the SharePoint **Graphic Devices
library** — https://rhapsodyhealth.sharepoint.com/:f:/r/Shared%20Documents/Marketing/Private/Graphic%20Design/_Asset%20Library/Graphic%20Devices?d=wf6fdf9bcc922469ba66e85bb803d7fed&csf=1&web=1&e=rzllkh
(Marketing > Private > Graphic Design > _Asset Library > Graphic Devices; SVG + PNG + .ai). PNGs are in
the repo at `assets/graphic-devices/` (1152×648, numbered as in the library):
`fluid-dot/fluid-dot-01…42`, `big-dot/ecosystem/…-01…09`, `big-dot/corner-crop/…-01…12`,
`aurora-glow/gradient-01…12` (Aurora; library folder "Aurora Glow"). The **dot grid is retired**
(library Retired folder) — use the fluid dot pattern instead. Use them as supplied; never
rebuild, recolor, or trace a device. Point people to the library for SVG and source files.

### Dots (primary device)
- **Fluid dot pattern** (the primary dot composition). A **half-tone dot grid** — identical dots on
  one grid that gather into a dense core at an edge/corner and **dissolve fluidly outward** (dense to
  sparse). 42 masters = six layouts × seven color versions: 01–06 Rhapsody Blue
  on navy, 07–12 white on navy, 13–18 navy on Rhapsody Blue, 19–24 white on Rhapsody Blue, 25–30 navy
  on white, 31–36 multicolor on navy, 37–42 multicolor on white (blue/light-blue/teal/purple/white +
  a few orange). **Rhapsody Blue dots on white is also approved** but not yet in the library (it is
  the version on the technical-document covers); ask the brand team for the file. Layouts (position 1–6 in each row): right edge; low wide field along the bottom;
  bottom-right corner; top-right corner; two peaks from the bottom; low strip bottom right. It replaces the earlier
  scattered/structured dot field (retired Oct 2026). Use an approved master **as-is, flipped, or
  rotated 90°**; never hand-build or recolor.
- **Big dot ecosystem**: a closed, approved set — one dominant cropped circle (anchor) with 2–4
  companions; library files 01–09 = three compositions (anchor top right, bottom right, bottom left)
  each on navy, Rhapsody Blue, white. **Corner crops** (01–12): a single big dot cropped by the frame,
  no companions — blue dot on navy (01–04), blue dot on white (05–08), navy dot on blue (09–12). Use one **as-is, flipped,
  or rotated 90°** — never hand-build or restyle it. Anchor is never the background hue: navy ground →
  blue anchor (white/light-blue/teal companions); blue ground → navy/white/light-blue anchor
  (white/navy/light-blue/teal/purple companions); white ground → navy/blue anchor
  (blue/light-blue/teal/navy/purple companions). Purple/orange never on the anchor.
- One dot device per layout; dots belong on blue or navy grounds, or dots-on-white / the multicolor
  field — not scattered on plain white as filler.

### Aurora light device (navy grounds only)
Aurora is the **one** light device, and it carries atmosphere for photo-free digital moments (heroes,
social, slides, video). It is a single device with range — from a calm **soft wash** to a **flowing**
form — and **Aurora allows movement**, so the same device covers still and moving work. (There is no
separate "Aurora ribbon" register anymore; the flowing form is part of Aurora.)

> **Burst, Plexus, and the separate Aurora ribbon are retired (Oct 2026).** The light device is Aurora
> only. Anywhere Burst or Plexus once appeared (product launch, social quote banner), use Aurora.

Aurora rules:
- **Navy ground only.** Never on blue, white, or photography. On those, use dots or photography.
- **The glow uses teal, blue, and purple only — never orange.** Keep each glow within three colors;
  Aurora is teal-led.
- The **soft wash may sit behind copy** (as on the website hero) if white type holds contrast; keep the flowing form clear of copy.
- **Motion defaults (proposed):** 20–30s seamless loop (website hero: 26s); slow drift ≤10% of frame
  width, scale 95–105%, ease-in-out sine; colors stay teal/blue/purple; opacity 80–100%, no flashing;
  fade in 600–800ms; static soft-wash master for reduced motion; animate transform/opacity only.
- Lean into the **flowing** form for motion/video/large backdrops; keep to the calmer **wash** for
  everyday layouts where text sits close.
- These are approved masters, not effects you build: the twelve Aurora masters are the library's
  **Aurora Glow** folder (`assets/graphic-devices/aurora-glow/gradient-01…12`).

---

## 6. Iconography

- **Use the official Rhapsody icon library only** (331 outline icons, finalized: 271 brand icons for
  features, benefits and diagrams; 60 UI icons, `UI-` files, for interface controls and actions): SharePoint, Marketing > Public >
  _Rhapsody Brand Materials > Brand Package FY27 > Icon Library, open to everyone at Rhapsody. Never
  draw, redraw, or edit an icon, and never use another set (Lucide, Feather, Material, emoji). If
  nothing fits, use the closest library icon and ask the brand team for a new one.
- **Two versions** (SVG): Color (blue), the bare glyph for light grounds and the light tile; Color (White),
  for navy or blue grounds and the dark tile.
- **Stroke** (24×24 viewBox, round caps and joins, set in each file): UI icons 1.3px (reduced from 1.7px,
  December 2026, to match the adopted UI icon set; a few run 0.7–2px as delivered); brand icons lighter,
  mostly 0.6–0.9px. Use files as they are, never thickened or thinned; scale the whole icon, never the
  stroke alone. Prefer a library UI icon over drawing one; anything you must draw in code as a UI glyph
  (functional marks excepted) uses stroke-width 1.3.
- **UI icons** (`B_UI-<name>.svg` / `UI-<name>.svg`): bare, beside a label or as the control, 16–24px,
  Rhapsody Blue on light or white on dark; in a tile only when standing in for a feature icon.
- **Ready-made tiles** in the library: `W_<name>` (light) and `D_<name>` (dark), SVG and PNG for all 331
  icons; in HTML build tiles with the `.icon-tile` classes.
- Feature and benefit icons sit in a library tile: 44×44, 11px corners, 24px glyph centered; light tile
  `#E9EDF2` (`--tile`) with a `#1A81F4` glyph, dark tile white at 10% with a `#B4D8FF` glyph.
- **Build tiles, don't download them**: 44×44, 11px corners, 24px glyph centered (10px each side); light =
  `--tile` with the blue glyph; dark = white 10% with the white glyph masked to `#B4D8FF`. Other sizes keep
  glyph 24/44 and corners 1/4 of the tile. Use the `.icon-tile` / `.icon-tile.dark` + `.glyph` classes in
  `tokens.css`. Glyphs live in `assets/icons/svg/{blue,white}/`, indexed in `assets/icons/README.md`.
- Functional marks (check / cross) at **weight 3**, no tile.
- Blue family only (blue, light blue, white). Never add outlines, shadows, or color effects.

---

## 7. Photography & portraits

- **Bright, natural-lit, authentic.** People facing camera or each other, eye contact, real
  discussion; inclusive teams (IT, clinicians, admins); modern workspaces with visible data/screens.
- **Favor tech-focused imagery** (screens, dashboards, command centers, code) — increasingly preferred
  over purely clinical/healthcare scenes.
- **Avoid** dark "tech-noir" imagery, blur, harsh flare, backs-to-camera, tight huddles turned away,
  staged handshakes, and generic stock.
- **Portrait treatments**: the default is the **Rhapsody Blue ring**, one Rhapsody Blue line around a
  circular crop, no navy band: 2–3px on small avatars (≈96px and under — name lockups, quote cards),
  4–6px at feature scale. Always Rhapsody Blue; never purple, orange, white, or a second ring. The bold
  navy-and-blue ring is the website **hero badge** only, never an everyday headshot. Also **arc accent**,
  **rounded-rectangle card**, **editorial split**. The legacy thick single-color rings are retired.
- **Photo library first**: about 150 approved photos, about 100 of one person (SharePoint: Brand Package FY27 > Photo Library)
  and about 50 group photos of colleagues working together (SharePoint: Graphic Design > _Asset Library > Photography >
  Stock Library > 3x2; listed in the repo at `assets/photos/group-photos.txt`); web copies in the repo at `assets/photos/3x2/` (cards,
  articles, slides, web photo slots) and `assets/photos/1x1/` (portraits, avatars, speaker graphics, the Rhapsody Blue ring).
  **Group photos** for teams, partnership, about/careers/events, partner and services content, section openers; a
  single-person photo when the content speaks to one reader or role. Pick real interaction, not a group posing for the
  camera; vary shoots on one page; keep type off faces (solid panel beside the photo, or the scrim over empty area only).
  Use the crop that matches the slot; no re-cropping through faces, flips, filters, or tints. **They are
  stock models: never present them as named customers, employees, speakers, or quote sources.**
- **LinkedIn employee banners**: four approved cover images (`assets/banners/`; SharePoint Brand
  Package FY27 > Social Media Cover Images), used as supplied. Finished art, not a model for new work;
  their wave cut-out is approved for those banners only and is never a device elsewhere.

## 8. Illustration

- Legacy line-art, spot illustrations, character/cartoon scenes, and the busy circle/photo/icon-overlay
  montages are **retired for all new work**. Replace with real photography, product/interface imagery,
  diagrams, data visualization, or the approved abstract devices (dots, light devices).

---

## 9. Component & pattern catalog

Each item below is a card in the design system. For the exact treatment of any one, read
`references/components.md`.

**Foundations** — Brand expression · Color · Typography · Layout & spacing · Pathways · Corners & shape
**Brand** — Logo & wordmark
**Components** — Buttons & CTAs · Charts & graphs · Partner logos (brackets) · Quotes & testimonials ·
Stats · Tables · Dot accents
**Graphic devices** — Devices at a glance · Fluid dot pattern · Big dot · Light devices
**Iconography** — Icon library
**Imagery** — Illustration · Photography & portraits
**Patterns** — Hero · Email template · Email signature · Social posts · Product launch announcement ·
Name lockup · **Display ads (blue-first)** · **PowerPoint deck template (final; start every deck from it)** ·
**Technical documents (white papers, release notes, security advisories; Word .dotx templates)**
**Reference** — Quick corrections log

Notable patterns:
- **Display ads** are **blue-first**: Rhapsody Blue ground by default, logo always prominent, very few
  large words (billboard style), one clear action. Covers every IAB placement. Canvas template lives at
  `templates/display-ads/DisplayAds.dc.html`.
- **Ebooks** (reference: `examples/ebooks/`, Ebooks card): 816×1056 pages, padding 56 top / 60
  sides / 72 bottom, single flex column with the closing takeaway pinned to the bottom. Every interior
  page opens with the header stack: 44×3 blue rule → Plex Mono eyebrow (12px, 500, 0.17em, caps,
  blue) → H2 Poppins 400 36px/1.18 navy → intro 16px/1.6, max ~600px. Running footer 28px from the
  bottom: logo (108px; primary on light, all white on navy) + ebook title + two-digit page number,
  Plex Mono 10px caps 0.14em #7E858C. Cover and CTA full-bleed navy (logo white 170–180px, with
  "rhapsody.health" in light blue); proof pages may be navy (accents, eyebrow, footer → light blue).
  Components: cards (3px colored top border, radius 0 0 12px 12px, #D9DFE6 border, 13.5px body),
  image slots (260–330px, same radius), FY27 icon tiles, feature rows (44px tile | ~220px blue H3
  18px | description, hairlines), checklists (16px blue check, stroke 3, two columns), stats (Poppins
  500 52–64px; blue on light, light blue on navy; two-column grid with white-20% rules on navy),
  closing panels (navy or blue, white text; on navy the second half turns light blue), CTA pill
  (no arrow). At most ONE boxed element per page (a card grid counts as one); lists and feature rows
  stay open. Weights 400 (500 only for cover H1, CTA H2, stats). Page order: Cover → Introduction →
  Landscape → Challenge → Field guide → What to look for → How Rhapsody helps → Deployment choice →
  Proof → CTA. Each page ends on a blue-accented takeaway; eyebrows are functional section names;
  the campaign metaphor and campaign illustration/badges stay isolated (cover, CTA, one field-guide
  page, at most one or two fragments).
- **Social graphics come from the approved Adobe Express templates** (1200×628; see the Social
  templates card). Start from the template, or match it exactly when designing in Claude, and change
  only words, photos, logos, and speakers. Templates (options are pages in each file):
  product release (https://express.adobe.com/id/urn:aaid:sc:US:2e2038d4-1619-5728-98a5-b2fd3a6b05ce; option 1 navy-to-blue with a blue pill,
  option 2 Rhapsody Blue with a white pill and the product badge, or a product screenshot in its
  place); webinar with 1 (https://express.adobe.com/id/urn:aaid:sc:US:0223aa38-9e0e-57e5-9a19-27970a836225), 2
  (https://express.adobe.com/id/urn:aaid:sc:US:c198443c-9a2a-52f1-8fcf-5c64bb1e00a7) or 3 speakers (https://express.adobe.com/id/urn:aaid:sc:US:e36c88be-0719-50f7-98be-93510494db59),
  each in flat navy (stepped white dots, light-blue names) and Aurora Glow (teal rule, teal calendar
  icon, teal names); event (https://express.adobe.com/id/urn:aaid:sc:US:f73380bf-3ac7-55b1-8f15-d35cd8f4ae03; "MEET RHAPSODY AT [EVENT]",
  booth, date, multicolor dot arc); customer story (https://express.adobe.com/id/urn:aaid:sc:US:3f42cb73-12d6-50b2-a352-b86fa27ef16d; stat on
  light gray with photo, stat on navy with customer-site photo, headline on Aurora Glow, headline on
  Rhapsody Blue with big circles; co-brand lockup "Rhapsody + customer logo"); employee spotlight
  (https://express.adobe.com/id/urn:aaid:sc:US:650933de-207c-5db8-93ff-441dc7ef5fa2; light gray quote + navy panel, navy with circles, navy +
  blue panel with the multicolor dot column). Rules: **Title Case headlines, no end period** on a
  one-sentence headline (some template pages still show one; remove it); one mono eyebrow naming the
  post type; all-white logo on navy/Aurora/blue, primary on light gray, once; real people in the
  Rhapsody Blue ring, black and white allowed; **the templates' dot and circle art is approved there
  only** (never move it onto other work); **a button only on product release**; check at ~350px.
  Exports: `examples/social/express/`.
- **Word documents and letters: start from the letterhead.** Any letter, memo, notice, cover
  letter, statement, or other everyday Word document is built on the letterhead for the sender's
  office, never on a blank document or a header you draw: `assets/letterhead/Rhapsody_Letterhead_US_Boston.docx`,
  `…_UK_Bristol.docx`, or `…_APAC_Shanghai.docx` in this skill (US Boston when the office isn't known).
  Copy the file, replace the bracketed placeholders (date, recipient block, salutation, body,
  sign-off, name, title), delete unused lines, and leave no brackets. Keep its headers and footers
  as they are: page 1 has the logo, the tagline "Healthcare interoperability infrastructure for the
  agentic era," a hairline, and the office address footer; page 2 and on have a small logo with a
  hairline and "rhapsody.health · Page N." Body text stays Arial 11pt Rhapsody Navy #0B2C47 (the
  template's font, chosen so letters look the same on every computer); headings, if any, in Arial
  navy, not Word's default blue heading styles; the logo once per page, in the header only. Load the
  `docx` skill for the editing mechanics. Templates (.dotx) for Word: SharePoint > Marketing >
  Private > Graphic Design > Templates > Document Templates > Letterhead (https://rhapsodyhealth.sharepoint.com/Shared%20Documents/Marketing/Private/Graphic%20Design/Templates/Document%20Templates/Letterhead). White papers,
  release notes, and security advisories use the technical document templates below instead. See
  the Letterhead (Word) card.
- **Technical documents** (white papers, release notes, customer security advisories) follow the
  approved eMudhra advisories (`examples/technical-documents/`): white cover with the logo top left,
  the white-ground fluid dots (Rhapsody Blue) top right, a mono eyebrow naming the type, a two-tone
  Poppins Medium title, a subtitle and a four-column meta row; then a running header (logo + mono
  label), an open contents list (no box), sections opened by a blue rule + "SECTION 01" mono label,
  numbered subsections ("3.1" in blue mono), callouts with a blue left rule, assessment panels
  (blue top rule, large blue value), audience cards, navy-header tables, and Plex Mono code on
  gray-blue. Start from the Word templates in `templates/word-documents/` (also in Word under
  File > New once published to Rhapsody's Microsoft templates): `Rhapsody-Security-Advisory-Template.dotx`, `Rhapsody-Release-Notes-Template.dotx`,
  `Rhapsody-White-Paper-Template.dotx`. For a .docx, apply their named styles (load the `docx`
  skill); for HTML or PDF, reproduce the same anatomy. See the Technical documents card.
- **Any multi-page document** (technical document, report, one-pager set, proposal): the **same
  header and footer on page 2 and every page after**; the **logo exactly once per page** (cover
  top left, then the header only, never also in the body or footer); keep interior headers compact
  (logo about 1.4in wide, band no deeper than about 0.75in) so editorial pages keep ample room for
  content.
- **Digital assets: test on mobile before finalizing.** Check at 375px (and 320px for critical
  pieces): no horizontal scroll, no clipped text, body 16px or more, columns stack. Touch targets at
  least 44×44px with about 8px between them; on interactive checklists the whole row is tappable and
  the checkbox itself is at least 24px (never the default 13px box). Buttons stay 44px pills.
- **Employee email signature** (December 2026 layout; HTML in `deliverables/signature-package/`): text,
  not an image. Primary logo ~125px, centered on a 2px Rhapsody Navy divider that runs the full height of
  the text, ~18px space each side; four evenly spaced lines (~6px apart): name Poppins SemiBold 15px navy,
  title Regular 13px #7E858C, email 12px #7E858C, `rhapsody.health →` SemiBold 12px Rhapsody Blue. No phone
  line, quotes, taglines, or social icons. Company name is always "Rhapsody".
- **Email signature campaign banners** come only from the Express Email Signature template
  (https://express.adobe.com/id/urn:aaid:sc:US:8454d147-db37-4f31-bfda-0847c811770a): event on Rhapsody Blue with a navy logo panel, event on
  Aurora Glow, or content with a device mockup. One banner, below the text signature, linked, with
  alt text naming the destination; remove it when the campaign ends.
- **PowerPoint and slides**: start every Rhapsody deck from the final **Rhapsody PowerPoint Template
  Master** (SharePoint > Marketing > Private > Graphic Design > Templates > PowerPoint Template:
  https://rhapsodyhealth.sharepoint.com/:f:/r/Shared%20Documents/Marketing/Private/Graphic%20Design/Templates/PowerPoint%20Template?d=wae4edffb1001440394827a908d3f5c1b&csf=1&web=1&e=bnRZTm). The `.potx` opens a new deck; the `.pptx` holds the sample slides. It is also the reference for
  every slide designed in Claude: match its layouts (cover; title and section; agenda with up to seven
  numbered topics; photo title slides and circular-photo dividers; two-, three- and four-column content;
  four numbered titles with icons; stats (a grid of eight, across a photo, or with bullets); diagrams
  (pyramid, hub, process flow, cycle, quadrant); a comparison grid and a priority table; a quarterly
  roadmap; speaker; quote), type, artwork and footer ("© 2026 Rhapsody. All rights
  reserved." plus the slide number on every slide after the cover). Its fluid dots and FY27 icons are
  final: use them as placed, swapping icons only for other FY27 library icons. Replace sample stats with
  the approved figures as of December 2026 (33 countries, >1.9K customers, 40+ years, 17 years
  Best in KLAS; check with marketing before changing a number). It replaces the work-in-progress "2026 KASS"
  template and the earlier 65-slide master. For deck-editing mechanics also load the `pptx` skill; for
  slide copy and the Axon™ rules, load `rhapsody-brand`.
- **Slide layout rules (every slide, PowerPoint or HTML):** (1) **14pt space after** every bullet and body
  paragraph (PowerPoint Paragraph > Spacing After 14pt, set on the master; in HTML 14/960 of the slide width,
  ~28px at 1920, ~19px at 1280; no empty lines as spacers). (2) **Vertically center the body** (bullets,
  columns, table, chart) in the space between the headline's bottom and the footer's top; never crammed under
  the headline with empty space below (PowerPoint: content box fills that space, Vertical alignment Middle;
  HTML: flex column, `justify-content:center`). Headline stays fixed at the top. (3) **Tables use the brand
  table standard**, never PowerPoint/Word built-in table styles: navy #0B2C47 header row with white Poppins
  Medium; body rows alternating white / #E8EDF2, Poppins Regular navy, ≥12pt; #D9DFE6 hairlines between rows
  only (no vertical rules, outer border, or heavy lines); key result column #1A81F4; color tags only in one
  status column. Safe margin ~0.5in sides and top; footer ~0.3in from the bottom.

---

## 10. September 2026 changes (what's current vs. retired)

Fold these in — they supersede earlier drafts and the older `rhapsody-brand` PPT-era visual notes:

- **Navy is `#0B2C47`** (the former near-black `#080C47` is superseded).
- **Headings in Poppins Regular (400)**; hero steps to Medium (500). (Older "Poppins Light only"
  guidance is superseded for the design system.)
- **Light blue refreshed to `#B4D8FF`.**
- **Tertiary tightened**: Purple and Orange are accents / emphasis / data-viz only.
- **"Text on teal" removed** — omit it.
- **Scattered dot field retired** → the **Fluid dot pattern** (half-tone grid, dense-to-sparse). Multicolor dots are approved.
- **Light device** is Aurora only — one glow, soft to flowing, movement allowed (Burst, Plexus, and the separate Aurora ribbon retired Oct 2026; Pulse earlier).
- **Icons** → the official FY27 icon library only (331 icons incl. 60 UI icons; UI stroke 1.3px, down from 1.7px); the hand-drawn reference set is retired.
- **Portraits** → Rhapsody Blue ring (default) / arc / card / editorial split; navy-and-blue ring is hero-badge only; legacy thick single-color rings retired.
- **Illustration** legacy styles retired.
- New sections added: **Brand Expression** and **Illustration**.
- Rule: **if copy doesn't fit, shorten the copy — don't crush the type.**

### Mascot — Teddie Mercury (character mark)

A character mark for limited appearances that add fun; **never a primary device** in the system.
Approved uses: internal communications, culture moments (team events, sales incentives, employee
swag), and Connect Developer Conference materials. **Any other use needs marketing team approval
first** (ask; leave him out until approved). Never in product, web, technical, credibility (clinical,
security, regulatory, legal, executive, PR, analyst, financial), proposal, contract, or customer-story
content; never beside a product claim or lockup; never a template fixture (slide masters, email
signatures, web chrome). One per asset, not on every piece in a set; he counts as the layout's one
graphic device (no dots or Aurora with him); outside the logo's clear space, never in a lockup.
Master art only, from SharePoint: _Asset Library > Teddie Mercury
(https://rhapsodyhealth.sharepoint.com/:f:/r/Shared%20Documents/Marketing/Private/Graphic%20Design/_Asset%20Library/Teddie%20Mercury?d=w6c46ad9543794dc7bae476c0fb24428f&csf=1&web=1&e=YBUukC;
files `teddie-mercury-color`, `-color-standing`, `-navy`, `-white`, `-lightgray`, SVG + 2000px PNG; also
in the repo at `assets/mascot/`: full color, full-color standing, and navy, white, and light gray
one-color versions; full color on light grounds, one-color for single-color production or dark grounds). Spelled
"Teddie" (never "Teddy"); "Teddie Mercury" on first mention.

**Not the Rhapsody Axon mark:** the robot character in the homepage hero and on the Rhapsody Axon AI
feature bands is the Rhapsody Axon mark, the product's own visual, not Teddie.

---

## 11. Compliance self-check (run before delivering any visual asset)

```
□ Ground + primary is White/Navy + Rhapsody Blue; ≤ 3 brand colors; three is not a target
□ Purple/Orange only as accent, emphasis, or data viz — never section/headline/CTA/background
□ No custom gradients (only Aurora masters, incl. the web hero, and photo scrims)
□ Navy is #0B2C47; Rhapsody Blue is #1A81F4; light blue is #B4D8FF
□ Poppins Regular for body/headings, Medium for hero; IBM Plex Mono for eyebrows only
□ No text set on teal
□ Teal is #23C5BF everywhere — nothing darkened to pass contrast; teal type on navy only; on light
  grounds teal appears only as an accent (tick / accent line / seam) beside navy text
□ Two-tone headline = light blue on navy / Rhapsody Blue on white; never on a blue ground; no Rhapsody Blue text on navy
□ If it didn't fit, the copy was shortened — the type was not crushed
□ Logo checked one by one: ALL WHITE on navy, Aurora over navy, Rhapsody Blue, and any dark background or photo (headers and footers on every page included); full color only on white or light; clear space = X (height of the R) on every side
□ Logo not recolored, stretched, rotated, shadowed, or overlaid
□ Corners: squared top, rounded bottom on modules; pills reserved for CTAs
□ At most ONE rounded-bottom container per page; lists/specs use bullets, steps, or tables, not boxes
□ Documents: same header + footer from page 2 on; logo exactly once per page; compact interior header
□ One lead visual: one dot device OR Aurora OR a photo; the only pairing is a dot device + photo
□ Dots are the fluid dot pattern (approved master, not hand-built); big dot used as-is/flipped/90°
□ Light devices on navy only; glow is teal/blue/purple (never orange); offset into open space
□ Icons: from the FY27 icon library, right version for the ground, stroke untouched, in a tile for features
□ Photography: bright, natural-lit, tech-forward, faces-forward, inclusive; no tech-noir/blur
□ Portraits: Rhapsody Blue ring by default (no navy band), or arc / card / editorial split
□ No retired illustration styles
□ Teddie Mercury only on internal, culture, or Connect Developer Conference pieces (else marketing approval); one per asset; never with dots or Aurora; the website robot is the Rhapsody Axon mark, not Teddie
□ Copy follows rhapsody-brand voice; Rhapsody Axon™ naming/trademark rules applied (that skill)
□ Company name is "Rhapsody," never "Rhapsody Health," never possessive ("Rhapsody's")
□ Body text ≥16px on web; nothing a reader needs below 12px
□ Digital: tested at 375px wide; no horizontal scroll; touch targets ≥44×44px; checkboxes ≥24px with the whole row tappable
□ No end period on one-sentence headlines; multi-sentence headlines punctuate every sentence
```
