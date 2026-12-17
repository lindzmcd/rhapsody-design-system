# Animated blog heroes

Wordless animated heroes for rhapsody.health blog posts. Navy ground with the
Aurora glow (the one light device) and line art in the feature-image motif
vocabulary. Motion follows the **Light devices** card: a seamless loop,
slow ease-in-out, transform and opacity only, no flashing.

A 4:1 band at 2800×700, so the hero sets the tone without pushing the article
down the page.

| File | Use |
|---|---|
| `rhapsody-blog-hero-ai-governance.html` | The master. Self-contained, no webfonts, scales to any container width, and honors `prefers-reduced-motion`. Use this on the site where you can. |
| `rhapsody-blog-hero-ai-governance.webm` | 2800×700, 10s, 100 KB. First choice where the CMS wants a video. |
| `rhapsody-blog-hero-ai-governance.mp4` | Same, H.264, 384 KB. Safari and older fallback. |
| `rhapsody-blog-hero-ai-governance-poster.png` | 2800×700 still. Video poster, reduced-motion fallback, and any surface that can't take motion. |

Both videos are exactly 10.000s / 300 frames, so they loop without a jump.
Autoplay them muted, looped, and `playsinline`.

## AI governance hero

For "The CIO's Guide to AI Governance and Automation in Healthcare."
One scene, looping every 10s, saying what the post says without a word of copy:
the policy is enforced at the point of access, so you can see which agents
reach the data and stop the ones that shouldn't.

- **Four callers on the left** — the APIs, MCP servers and AI agents reaching
  clinical data. All four can reach the policy layer, and all four have a route beyond it.
- **The layer is the gate, and it is the only thing doing the work.** Nothing
  travels along it and nothing is marked on it. A request either goes through
  it or is caught by it.
- **Requests arrive one at a time, light blue, unverified.** Three enter the
  gate and come out the far side teal — verified — and carry on to the data.
  The colour change happens inside the gate, so clearing it is the moment of
  permission.
- **The second request runs at the gate, is caught and recoils.** A beat after
  it has gone, a light-blue cross lands in the gate on that lane. The delay
  and the placement both say the same thing: the refusal is the gate
  answering, not the request failing on its own.
- **Its route past the gate is there, and stays empty.** Every caller has a
  path to the data, so the refusal is a decision made at the gate rather than
  something settled before the request was ever sent. The empty stretch of
  track is what blocked looks like.
- The cross clears in the last second and the scene repeats, so the block is on
  screen roughly every ten seconds rather than once in a long cycle.

No red, no words. Light blue means unverified, teal means verified and allowed,
and a cross in the gate with an empty route beyond it means refused.

The poster is captured at t=5.0s: one request on its way in, one cleared and
leaving the gate in teal, and the cross sitting in the gate.
The reduced-motion still freezes the same three facts.

**On the grounded pulse.** The dot-and-ring signature that closes the motifs on
the feature image and the tall SECURE graphic is not in this hero. In a 4:1
band with a full-height data store there is no base to anchor it to, and
floating it beside the store read as a stray broadcast rather than a signature.
The motif closes on the data store instead.

**On the loop length.** The Light devices card defaults to a 20–30s loop. That
is for ambient drift; this is a narrative scene, and at 20s the one moment that
carries the message would be on screen once a cycle. At 10s it repeats often
enough to be read. The Aurora drift still runs the full 10s, slow and unhurried.

## Re-rendering

```bash
cd deliverables/blog-hero-animations/source
NODE_PATH=/opt/node-tools/node_modules node render-hero.mjs ../rhapsody-blog-hero-ai-governance.html /tmp/frames
```

The script drives the Web Animations timeline rather than recording in real
time, so frame 0 and frame 300 are the same image and the loop is exact. It
writes the 2× poster and a 2× frame sequence, then:

```bash
ffmpeg -y -framerate 30 -i /tmp/frames/f%04d.png -c:v libvpx-vp9 -crf 36 -b:v 0 -pix_fmt yuv420p -an out.webm
```

```bash
ffmpeg -y -framerate 30 -i /tmp/frames/f%04d.png -c:v libx264 -preset slow -crf 22 -pix_fmt yuv420p -movflags +faststart -an out.mp4
```

Keep a hero loop at or under about 1 MB.
