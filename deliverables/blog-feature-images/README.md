# Blog feature images

Feature images for rhapsody.health blog posts, built on the website feature image
system in `templates/feature-image` (1200×630, exported at 2× = 2400×1260 PNG).
Rules: the **Website feature image** card, `components/feature-image.html`.

| File | Post |
|---|---|
| `rhapsody-blog-cio-guide-ai-governance.png` | The CIO's Guide to AI Governance and Automation in Healthcare — Sagnik Bhattacharya |

## Slots used

| Slot | Content |
|---|---|
| Eyebrow | `Blog · Sagnik Bhattacharya, CEO` |
| Headline | The CIO's guide to **AI governance and automation in healthcare** (light blue from "AI") |
| Motif | A POLICY rail governing a three-step automated pipeline, with the agent node in the middle tile, a teal check badge on the rail, and the grounded pulse |
| Lockup | `Rhapsody` |

The headline is long, so it uses two tweaks the template sanctions: the 46px
"slightly long" size and the 1.55fr text column. That lands a three-line stack with
no orphan. Don't invent other sizes.

## Re-rendering

`source/` holds only the filled template. The renderer, the embedded fonts, and the QA
checks live with the template, so run it from there:

```bash
cp deliverables/blog-feature-images/source/cio-guide-ai-governance.html templates/feature-image/source/
cd templates/feature-image/source
NODE_PATH=/opt/node-tools/node_modules node render-feature.mjs cio-guide-ai-governance.html
```

It fails if Poppins didn't load or a line ends on a single word, then writes
`<name>-image.png` (2400×1260) and `<name>-motif.png`. Eyeball the motif crop for
stray or overlapping lines, then copy the image back here.
