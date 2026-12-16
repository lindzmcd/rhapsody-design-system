# Animated blog heroes

Wordless animated heroes for rhapsody.health blog posts. Navy ground with the
Aurora glow (the one light device) and line art in the feature-image motif
vocabulary. Motion follows the **Light devices** card: a 24s seamless loop,
slow ease-in-out, transform and opacity only, no flashing.

A 4:1 band at 2800×700, so the hero sets the tone without pushing the article
down the page.

| File | Use |
|---|---|
| `rhapsody-blog-hero-ai-governance.html` | The master. Self-contained, no webfonts, scales to any container width, and honors `prefers-reduced-motion`. Use this on the site where you can. |
| `rhapsody-blog-hero-ai-governance.webm` | 2800×700, 24s, 285 KB. First choice where the CMS wants a video. |
| `rhapsody-blog-hero-ai-governance.mp4` | Same, H.264, 862 KB. Safari and older fallback. |
| `rhapsody-blog-hero-ai-governance-poster.png` | 2800×700 still. Video poster, reduced-motion fallback, and any surface that can't take motion. |

Both videos are exactly 24.000s / 720 frames, so they loop without a jump.
Autoplay them muted, looped, and `playsinline`.

## AI governance hero

For "The CIO's Guide to AI Governance and Automation in Healthcare."
The loop says what the post says, without a word of copy:

- Four callers on the left: the APIs, MCP servers and AI agents reaching clinical data.
- Two of them surface and fade back, the connections a committee never had submitted to it.
- Each request travels to the policy layer, where light moves continuously.
- Three clear it, get a teal check, and carry on to the data core.
- One is held at the layer. It gets an open ring instead of a check and nothing passes.

No red, no cross, no words. Teal check means allowed, open ring means held.

**The teal dot and ring under the data core** is the grounded pulse, the
signature that closes every motif in this system (see the **Website feature
image** card). It is anchored to the core, not broadcasting from it, and it
answers each approved request with one soft expansion, so the core reads as
live and on the record rather than as a static box. It is part of the motif
vocabulary, so leave it in unless there is a reason not to.

The poster is captured at t=5s, the one moment that holds the whole story: an
approved request in flight to the core, a check on the layer, and the held ring.

## Re-rendering

```bash
cd deliverables/blog-hero-animations/source
NODE_PATH=/opt/node-tools/node_modules node render-hero.mjs ../rhapsody-blog-hero-ai-governance.html /tmp/frames
```

The script drives the Web Animations timeline rather than recording in real
time, so frame 0 and frame 720 are the same image and the loop is exact. It
writes the 2× poster and a 2× frame sequence, then:

```bash
ffmpeg -y -framerate 30 -i /tmp/frames/f%04d.png -c:v libvpx-vp9 -crf 36 -b:v 0 -pix_fmt yuv420p -an out.webm
```

```bash
ffmpeg -y -framerate 30 -i /tmp/frames/f%04d.png -c:v libx264 -preset slow -crf 22 -pix_fmt yuv420p -movflags +faststart -an out.mp4
```

Keep a hero loop at or under about 1 MB.
