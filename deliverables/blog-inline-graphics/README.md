# Mid-blog graphics

Inline artwork for rhapsody.health blog posts. Navy is an approved band ground
for emphasis (see the **Web pages** card), so these sit in the article as a
feature block between white and gray-blue content bands.

Each one opens the way every section of the site opens: accent rule, IBM Plex
Mono eyebrow in caps, then the headline. Tiles, connectors and the grounded
pulse come from the feature-image motif vocabulary.

| File | Post |
|---|---|
| `rhapsody-blog-secure-framework.png` | The SECURE framework, for "The CIO's Guide to AI Governance and Automation in Healthcare" |

## The SECURE framework

760×932, exported at 2× (1520×1864). Designed at the live website type scale,
so displayed at 760px the type lands on the site's own sizes: 40px Medium
headline, 20px Medium step names, 16px Regular body, 13px mono labels.

The six steps run down a single column so the initials read S, E, C, U, R, E in
order, and the connector threads them from first sign-up to final evidence. The
grounded pulse closes the sequence on step 6, the record. Step copy is the
article's, unchanged.

Portrait suits a content column and reflows well on a phone. If a post ever
needs a landscape cut, rebuild it as two columns of three filled row-first
(S E / C U / R E), which keeps the acronym in reading order.

## Re-rendering

```bash
cd deliverables/blog-inline-graphics/source
NODE_PATH=/opt/node-tools/node_modules node render-graphic.mjs secure-framework.html
```

The script blocks Google Fonts and injects the embedded Poppins and IBM Plex
Mono from `templates/feature-image/source/fonts`, so it renders the same
offline. It fails if either font didn't load or if anything overflows the card,
then writes the PNG at 2×.
