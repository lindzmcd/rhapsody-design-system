# Animated blog heroes

Wordless animated heroes for rhapsody.health blog posts. Navy ground with the
Aurora glow (the one light device) and line art in the feature-image motif
vocabulary. Motion follows the **Light devices** card: a seamless loop,
slow ease-in-out, transform and opacity only, no flashing.

A 4:1 band at 2800×700, so a hero sets the tone without pushing the article
down the page.

Two of them so far, built on the same grid and the same vocabulary so they read
as a pair: **AI governance** and **integration automation**. Each ships as four
files under the same stem.

| File | Use |
|---|---|
| `<stem>.html` | The master. Self-contained, no webfonts, scales to any container width, and honors `prefers-reduced-motion`. Use this on the site where you can. |
| `<stem>.webm` | 2800×700, 10s, around 100 KB. First choice where the CMS wants a video. |
| `<stem>.mp4` | Same, H.264, around 400 KB. Safari and older fallback. |
| `<stem>-poster.png` | 2800×700 still. Video poster, reduced-motion fallback, and any surface that can't take motion. |

Stems: `rhapsody-blog-hero-ai-governance`, `rhapsody-blog-hero-automation-integration`.

Every video is exactly 10.000s / 300 frames, so they loop without a jump.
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

## Integration automation hero

The companion piece, for the automation half of the same post. Same band, same
ground, same line vocabulary, deliberately a different shape of motion: the
governance hero holds still and lets traffic move, this one builds itself.

- **A source system on the left, a destination on the right.** The three rows
  inside each one are the three lanes, so every lane starts and ends on
  something real.
- **The work between them builds itself.** A lane draws out of the source, the
  interface it needs appears on the way, and the rest of the lane draws on to
  the destination. Nothing is dragged into place.
- **A teal check lands on each interface.** That is the one beat that waits on
  a person: the automation does the building, a human signs it off.
- **Only then does data move.** A teal request runs the finished lane end to
  end, passing behind the interface it travels through.
- **Three lanes, staggered down and to the right**, each starting before the
  last has finished, so the piece reads as a line running rather than three
  separate events. All three stand complete, the set clears, and it builds the
  next one.

The interfaces are offset in x as well as y on purpose. Stacked in a column
they read as a single moving part; on a diagonal they read as a run of work.

The poster is captured at t=6.6s: three lanes complete and signed off, with a
request in flight on the bottom one.

## Re-rendering

```bash
cd deliverables/blog-hero-animations/source
NODE_PATH=/opt/node-tools/node_modules node render-hero.mjs ../<stem>.html /tmp/frames <poster-ms>
```

`<poster-ms>` is the moment to freeze for the poster: 5000 for the governance
hero, 6600 for the automation one. It defaults to 5000.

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
