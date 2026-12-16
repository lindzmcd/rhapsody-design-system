# Mid-blog graphics

Inline artwork for rhapsody.health blog posts. Navy is an approved band ground
for emphasis (see the **Web pages** card), so these sit in the article as a
feature block between white and gray-blue content bands.

Each one opens the way every section of the site opens: accent rule, IBM Plex
Mono eyebrow in caps, then the headline. Tiles and connectors come from the
feature-image motif vocabulary.

| File | Size | Post |
|---|---|---|
| `rhapsody-blog-secure-framework.png` | 2800×860 | The SECURE framework, horizontal. **Use this one.** |
| `rhapsody-blog-secure-framework-tall.png` | 1520×1864 | The same content stacked vertically. Keep for a narrow slot or a social cut. |

## The SECURE framework

Six steps across, so the initials read S, E, C, U, R, E left to right and the
block stays short in the scroll. The connector threads the steps from first
sign-up to final evidence and ends on Evidence. Step copy is the article's,
unchanged.

Designed at 1400×430 and exported at 2×, the same 2800 width as the hero, so
both drop into the same full-width slot. That also keeps the type on the live
website scale at full width: 40px Medium headline, 20px Medium step names and
16px Regular body. The tiles carry the order, so the steps aren't numbered.

Each step's copy is set to a 130px measure so it stacks under its tile rather
than running wide. That is the narrowest the copy takes without stranding a
short word on a line of its own; below about 120px it starts to break badly. **Place it full width, not inside the text
column** — a six-across band scaled into an 800px column puts the body copy
near 9px.

If it ever has to sit inside the text column, use the tall cut, or rebuild the
wide one as two rows of three filled row-first (S E C / U R E), which keeps the
acronym in reading order.

The grounded pulse from the motif vocabulary is on the tall cut only. In a row
of six it reads as a seventh step, so the horizontal version ends on the
Evidence tile instead.

## Re-rendering

```bash
cd deliverables/blog-inline-graphics/source
MAX_DESC_LINES=2 NODE_PATH=/opt/node-tools/node_modules node render-graphic.mjs secure-framework-wide.html
```

```bash
cd deliverables/blog-inline-graphics/source
NODE_PATH=/opt/node-tools/node_modules node render-graphic.mjs secure-framework.html
```

The script blocks Google Fonts and injects the embedded Poppins and IBM Plex
Mono from `templates/feature-image/source/fonts`, so it renders the same
offline. It fails if either font didn't load, if anything overflows the card,
or, with `MAX_DESC_LINES`, if a step description wraps past that many lines and
strands a word. Then it writes the PNG at 2×.
