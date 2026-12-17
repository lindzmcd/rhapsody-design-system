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
| `<stem>.webm` | 2800×700, 10s. First choice where the CMS wants a video. |
| `<stem>.mp4` | Same, H.264. Safari and older fallback. |
| `<stem>-poster.png` | 2800×700 still. Video poster, reduced-motion fallback, and any surface that can't take motion. |

| Stem | WebM | MP4 |
|---|---|---|
| `rhapsody-blog-hero-ai-governance` | 101 KB | 384 KB |
| `rhapsody-blog-hero-automation-integration` | 465 KB | 688 KB |

The automation hero costs more because the whole field is in motion rather
than a handful of marks. Both stay inside the 1 MB the Light devices card
asks of a hero loop.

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

The companion piece, for the automation half of the same post. Same ground,
same palette, same line vocabulary — and deliberately a different structure,
so the two are never mistaken for one another. No callers, no gate, no
left-to-right traffic. There are no endpoints in this one at all.

- **A field of interfaces**, three rows deep and the full width of the band,
  wired to their neighbours in a lattice. At the start of a pass nothing is
  built: the whole field sits as faint outlines.
- **A wave crosses the band, left to right.** Each interface draws itself in,
  flares teal the instant it lands, and the mesh wires it to the ones beside
  it. Teal appears only at that instant, so it stays an accent travelling
  across the field rather than a colour the piece sits in.
- **The field stands complete for a couple of seconds**, then clears the same
  way it arrived, and the next pass begins. Nothing is lit at the loop
  boundary, so the restart is invisible.

It is the volume that carries the message, not any one object. This is work
nobody is doing by hand, running continuously and finishing faster than you
can follow any single piece of it.

Every element shares one set of keyframes and is phased by a negative
`animation-delay` derived from its x position. That is what makes the wave,
and it keeps the file small: one build, one flare, one wire, 57 delays.

The poster is captured at t=2.4s, mid-wave: the built mesh behind, the teal
flare band at the front of the wave, the field still to come ahead of it. The
fully built frame is flatter and makes a worse still.

## Re-rendering

```bash
cd deliverables/blog-hero-animations/source
NODE_PATH=/opt/node-tools/node_modules node render-hero.mjs ../<stem>.html /tmp/frames <poster-ms>
```

`<poster-ms>` is the moment to freeze for the poster: 5000 for the governance
hero, 2400 for the automation one. It defaults to 5000.

Each capture waits two animation frames before the screenshot. Seeking a
paused animation does not repaint straight away — composited opacity can lag
a frame — and without that wait a few elements render a stale state.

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
